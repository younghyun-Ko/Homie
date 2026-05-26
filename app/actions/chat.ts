'use server';

import { createClient } from '@/app/utils/supabase/server';
import type { PropertyData } from '@/app/components/PropertyCard';
import type { Message } from '@/app/types/chat';

export async function getConversations() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('chats')
    .select('id, title, created_at')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Failed to get conversations:', error);
    return [];
  }
  
  return data.map((d) => ({
    id: d.id,
    title: d.title || '새 대화',
    createdAt: new Date(d.created_at).getTime(),
  }));
}

export async function getMessages(chatId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('messages')
    .select('*')
    .eq('chat_id', chatId)
    .order('created_at', { ascending: true });

  if (error) {
    console.error('Failed to get messages:', error);
    return [];
  }

  return data.map((d) => ({
    id: d.id,
    role: d.role as 'user' | 'bot',
    text: d.text.startsWith('[HIDDEN] ') ? d.text.replace('[HIDDEN] ', '') : d.text,
    isHidden: d.text.startsWith('[HIDDEN] '),
    timestamp: new Date(d.created_at).getTime(),
  }));
}

export async function createConversation(id: string, title: string) {
  const supabase = await createClient();
  const { error } = await supabase.from('chats').insert({
    id,
    title,
  });
  
  if (error) {
    console.error('Failed to create conversation:', error);
    return { success: false, error: error.message };
  }
  return { success: true };
}

export async function saveMessage(message: Omit<Message, 'isStreaming' | 'isError'>, chatId: string, isHidden: boolean = false) {
  const supabase = await createClient();
  const textToSave = isHidden ? `[HIDDEN] ${message.text}` : message.text;
  
  const { error } = await supabase.from('messages').insert({
    id: message.id,
    chat_id: chatId,
    role: message.role,
    text: textToSave,
  });

  if (error) {
    console.error('Failed to save message:', error);
    return { success: false, error: error.message };
  }
  return { success: true };
}

export async function savePropertyToChat(chatId: string, property: PropertyData) {
  const supabase = await createClient();
  
  // 동시성 문제 완화를 위해 먼저 가져온 후 업데이트
  const { data, error: selectError } = await supabase
    .from('chats')
    .select('metadata')
    .eq('id', chatId)
    .single();
    
  if (selectError) {
    console.error('Failed to get chat metadata:', selectError);
    return { success: false, error: selectError.message };
  }
  
  // 타입 단언 및 안전한 복사
  const existingMeta = (data?.metadata as Record<string, any>) || {};
  const savedProps: PropertyData[] = Array.isArray(existingMeta.savedProperties) 
    ? [...existingMeta.savedProperties] 
    : [];
  
  // 중복 확인
  if (!savedProps.some(p => p.id === property.id)) {
    savedProps.push(property);
    const { error: updateError } = await supabase
      .from('chats')
      .update({
        metadata: { ...existingMeta, savedProperties: savedProps as any }
      })
      .eq('id', chatId);
      
    if (updateError) {
      console.error('Failed to update chat metadata:', updateError);
      return { success: false, error: updateError.message };
    }
  }
  
  return { success: true };
}

export async function getSavedProperties() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('chats')
    .select('metadata');

  if (error) {
    console.error('Failed to get saved properties:', error);
    return [];
  }

  const allSaved: PropertyData[] = [];
  const seenIds = new Set<string>();

  data.forEach((row) => {
    const meta = row.metadata as Record<string, any>;
    const props = Array.isArray(meta?.savedProperties) ? meta.savedProperties : [];
    props.forEach((p: PropertyData) => {
      if (!seenIds.has(p.id)) {
        seenIds.add(p.id);
        allSaved.push(p);
      }
    });
  });

  return allSaved;
}
