import { gql } from '@apollo/client';

export const CREATE_CHAT = gql`
  mutation CreateChat($title: String!, $user_id: uuid!) {
    insert_chats_one(object: { title: $title, user_id: $user_id }) {
      title
      id
      created_at
    }
  }
`;

// export const INSERT_MESSAGE = gql`
//   mutation InsertMessage($chat_id: uuid!, $content: String!) {
//     insert_messages_one(object: {
//       chat_id: $chat_id
//       content: $content
//     }) {
//       id
//       content
//       created_at
//       user_id
//     }
//   }
// `;

export const DELETE_CHAT = gql`
  mutation DeleteChat($chat_id: uuid!) {
    delete_messages(where: { chat_id: { _eq: $chat_id } }) {
      affected_rows
    }
    delete_chats_by_pk(id: $chat_id) {
      id
    }
  }
`;

export const SEND_MESSAGE_ACTION = gql`
  mutation SendMessage($chat_id: uuid!, $content: String!) {
    sendMessage(chat_id: $chat_id, content: $content) {
      response
    }
  }
`;

export const UPDATE_CHAT_TITLE = gql`
  mutation UpdateChatTitle($chat_id: uuid!, $title: String!) {
    update_chats_by_pk(pk_columns: { id: $chat_id }, _set: { title: $title }) {
      id
      title
    }
  }
`;