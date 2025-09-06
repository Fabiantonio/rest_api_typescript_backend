import swaggerJSDoc from "swagger-jsdoc";
import { SwaggerUiOptions } from "swagger-ui-express";

const options: swaggerJSDoc.Options = {
  swaggerDefinition: {
    openapi: "3.0.2",
    tags: [
      {
        name: "Products",
        description: "API operations realated to products",
      },
    ],
    info: {
      title: "REST API Node.js / Express / TypeScript",
      version: "1.0.0",
      description: "ÄPI Docs for Products",
    },
  },
  apis: ['./src/router.ts']
};

const swaggerSpec = swaggerJSDoc(options);

const swaggerUiOptions : SwaggerUiOptions = {
  customCss: `.topbar-wrapper .link {
    content: url('https://www.adobe.com/creativecloud/design/discover/media_1eeac4f414fef7a2538f45d131ecae95e859923d9.png?width=750&format=webply&optimize=medium');\
    background-size: contain;
    width: 150px;
    height: 40px;}`,
  customSiteTitle: "Products API Docs",
}

export default swaggerSpec; 
export { swaggerUiOptions };
