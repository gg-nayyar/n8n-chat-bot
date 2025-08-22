import { useQuery, useMutation, useSubscription } from '@apollo/client';
import { GET_MESSAGES } from '../graphql/queries';
import { SEND_MESSAGE_ACTION } from '../graphql/mutations';
import { SUBSCRIBE_TO_MESSAGES } from '../graphql/subscriptions';
import { Message } from '../types';
import { nhost } from '../config/nhost';
import axios from 'axios';

export const useMessages = (chatId: string) => {
  const { data, loading, error } = useQuery<{ messages: Message[] }>(GET_MESSAGES, {
    variables: { chat_id: chatId },
    skip: !chatId,
  });
  console.log("Data:", data);

  const { data: subscriptionData } = useSubscription<{ messages: Message[] }>(
    SUBSCRIBE_TO_MESSAGES,
    {
      variables: { chat_id: chatId },
      skip: !chatId,
    }
  );

  console.log("Subscription Data: ", subscriptionData);

  const [, { loading: sendingToBot }] = useMutation(SEND_MESSAGE_ACTION);

  const sendMessage = async (content: string) => {
    if (!chatId) return;

    try {
      console.log("Calling: ", content);
      if(!content) return;

      const res = await axios.post('https://krishnayyar.app.n8n.cloud/webhook/hasura/send-message', {
        input: {
          chat_id: chatId,
          content,
        }
      }, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${nhost.auth.getAccessToken()}`,
          'user-id': nhost.auth.getUser()?.id || '',
          'role': "user"
        }
      });

      console.log("Response from webhook: ", res);
    } catch (error) {
      console.error('Error sending message:', error);
      throw error;
    }
  };

  const messages = subscriptionData?.messages || data?.messages || [];

  return {
    messages,
    loading,
    error,
    sendingToBot,
    sendMessage,
  };
};