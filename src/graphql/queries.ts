import { gql } from '@apollo/client';

export const GET_CHATS = gql`
  query GetChatsByUserId($user_id: uuid!) {
    chats(where: { user_id: { _eq: $user_id } }) {
      id
      title
      user_id
      created_at
      messages(order_by: { created_at: asc }) {
        id
        content
        created_at
      }
    }
  }
`;

export const GET_MESSAGES = gql`
  query GetMessages($chat_id: uuid!) {
    messages(
      where: { chat_id: { _eq: $chat_id } }
      order_by: { created_at: asc }
    ) {
      id
      content
      role
      created_at
      user_id
    }
  }
`;

export const GET_CHAT_DETAILS = gql`
  query GetChatDetails($chat_id: uuid!) {
    chats_by_pk(id: $chat_id) {
      id
      title
      created_at
      updated_at
    }
  }
`;