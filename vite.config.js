// Vite only serves the game here: index.html, game.js and the pictures in img/, as they are.
// game.js is a normal <script> (not a module), so Vite does not follow it by itself:
// this plugin reloads the page whenever a file of the game is saved.
export default {
  server: {
    open: false,
  },
  plugins: [
    {
      name: "reload-the-game",
      handleHotUpdate({ file, server }) {
        if (file.includes("/node_modules/")) return;
        server.ws.send({ type: "full-reload" });
        return [];
      },
    },
  ],
};
