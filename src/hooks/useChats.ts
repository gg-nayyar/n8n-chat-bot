import { useQuery, useMutation, useSubscription } from '@apollo/client';
import { GET_CHATS } from '../graphql/queries';
import { CREATE_CHAT, DELETE_CHAT } from '../graphql/mutations';
import { SUBSCRIBE_TO_CHATS } from '../graphql/subscriptions';
import { Chat } from '../types';
import { useEffect, useState } from 'react';
import { nhost } from '../config/nhost';
// import { v4 as uuidv4 } from 'uuid';

export const useChats = () => {
  
  const { data, loading, error, refetch } = useQuery<{ chats: Chat[] }>(GET_CHATS, {
    variables: {
      user_id: nhost.auth.getUser()?.id
    },
    fetchPolicy: "cache-and-network", // Optional: ensures fresh data
  });

  const { data: subscriptionData } = useSubscription<{ chats: Chat[] }>(SUBSCRIBE_TO_CHATS);

  const [createChatMutation, { loading: creating }] = useMutation(CREATE_CHAT, {
    refetchQueries: [GET_CHATS],
  });

  const [deleteChatMutation, { loading: deleting }] = useMutation(DELETE_CHAT, {
    refetchQueries: [GET_CHATS],
  });


  const [chats, setChats] = useState<Chat[]>(data?.chats || []);

  useEffect(() => {
    if (!loading && data) {
      setChats(data.chats);
    }
  }, [loading])

  const createChat = async (title: string) => {
    try {
      // Get userid from cookies
      const userCookie = document.cookie.split('; ').find(row => row.startsWith('user='));
      
      const userId = userCookie?.split("=")[1];
      const result = await createChatMutation({
        variables: { title, user_id: userId },
      });
      setChats([...chats, result.data?.insert_chats_one]);
      return result.data?.insert_chats_one;
    } catch (error) {
      console.error('Error creating chat:', error);
      throw error;
    }
  };

  const deleteChat = async (chatId: string) => {
    try {
      await deleteChatMutation({
        variables: { chat_id: chatId },
      });
    } catch (error) {
      console.error('Error deleting chat:', error);
      throw error;
    }
  };

  // const chats = subscriptionData?.chats || data?.chats || [];

  return {
    chats,
    loading,
    error,
    creating,
    deleting,
    createChat,
    deleteChat,
    refetch,
  };
};