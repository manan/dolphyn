/* eslint-disable no-unused-vars */
/* eslint-disable arrow-body-style */
/* eslint-disable import/prefer-default-export */
import CryptoJS from 'crypto-js';

const privateKey = '5362fb6f-1761-42b7-be45-1c68bc11d03b';
const overrideEncryption = false;

export const decryptMessage = (ciphertext, key = privateKey) => {
  if (overrideEncryption) return ciphertext;
  if (ciphertext == null) return null;
  return CryptoJS.AES.decrypt(ciphertext.toString(), key).toString(CryptoJS.enc.Utf8);
};

export const encryptMessage = (message, key = privateKey) => {
  if (overrideEncryption) return message;
  if (message == null) return null;
  return CryptoJS.AES.encrypt(message, key).toString();
};
