const GET_TOKEN = { path: "/oauth2/token", method: "POST" } as const;

interface GetTokenRequestBody {
  client_id: string;
  client_secret: string;
  grant_type: "client_credentials";
}

export { GET_TOKEN, type GetTokenRequestBody };
