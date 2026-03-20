
  # Community Resource Hub Website

  This is a code bundle for Community Resource Hub Website. The original project is available at https://www.figma.com/design/S4PQo9M6LY9v6oHJsEHVhY/Community-Resource-Hub-Website.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.

  ## AI Navigator setup

  To enable OpenAI-powered semantic matching in the Community Navigator, create a `.env.local` file:

  ```
  VITE_OPENAI_API_KEY=your_openai_api_key_here
  VITE_OPENAI_MODEL=gpt-4.1-mini
  ```

  If no API key is present, the navigator automatically falls back to local intent matching and crisis heuristics.
  
