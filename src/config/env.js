import 'dotenv/config';
export const env = process.env;
export const fail = (status, message) => { throw Object.assign(new Error(message), { status }); };
