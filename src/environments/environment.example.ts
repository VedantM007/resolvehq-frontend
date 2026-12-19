export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api/v1',
  auth0: {
    domain: 'YOUR_AUTH0_DOMAIN',
    clientId: 'YOUR_AUTH0_CLIENT_ID',
    authorizationParams: {
      redirect_uri: window.location.origin,
      audience: 'YOUR_API_IDENTIFIER',
      scope: 'openid profile email',
    },
  },
};