export const environment = {
  production: true,

  // --- CONFIGURACIÓN PARA DESARROLLO LOCAL (Docker / Spring Boot local) ---
  // catalogoApiUrl: 'http://localhost:8081/api/productos',
  // inventarioApiUrl: 'http://localhost:8082/api/v1/inventario',

  // --- CONFIGURACIÓN DE AWS NUBE (Activa para despliegue y video EFT) ---
  apiGatewayUrl: 'https://lk7j2r33td.execute-api.us-east-1.amazonaws.com',
  catalogoApiUrl: 'https://lk7j2r33td.execute-api.us-east-1.amazonaws.com/api/productos',
  inventarioApiUrl: 'https://lk7j2r33td.execute-api.us-east-1.amazonaws.com/api/v1/inventario',

  msal: {
    clientId: '489756c2-cdbb-4f16-8147-838100b537ea',
    authority: 'https://login.microsoftonline.com/ddfccc4f-6e03-4e1c-90b3-e5ba0d8a9523',
    redirectUri: 'https://unrivaled-pothos-1710ed.netlify.app', //Nueva URI
    scopes: [
      'api://0a8285a1-9a6e-4150-9ffc-57c1badf3bff/api.read',
      'api://0a8285a1-9a6e-4150-9ffc-57c1badf3bff/api.write'
    ]
  }
};