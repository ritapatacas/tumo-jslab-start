/// <reference path="tumo-jslab.d.ts" />
/*  =========================================================================
                              JS: DO ZERO AO JOGO!
    =========================================================================

     1. Muda alguma coisa e corre o jogo:
          no editor, carrega em ▶ Correr (ou Ctrl + R);
          no VS Code, grava (Ctrl + S) e vê o browser.
     2. Deu erro? Lê a mensagem vermelha: diz-te a linha.
     3. Estás preso? Abre o guia (botão Ajuda, em cima).

     Este ficheiro tem 3 partes:
       DECLARE VARIABLES   as caixas onde guardas as coisas
       DECLARE FUNCTIONS   o que o teu jogo faz (aqui ainda NÃO corre)
       CALL FUNCTIONS      põe tudo a correr

     Primeira missão: põe o quadrado azul a mexer com as setas!

    =====================================================================  */

Game.createGame();   // creates the game: the screen where everything shows up


/*  ------------------------  DECLARE VARIABLES  ------------------------  */

let player;   // our main object, created in start()



/*  ------------------------  DECLARE FUNCTIONS  ------------------------  */

// Declare: give a function a name and write what it does. It does NOT run yet.

let start = function () {   // puts the game at the beginning: creates the objects
  player = Draw.square({ position: "center", color: "blue" });   // creates the player: a blue square, in the centre

};

let run = function () {     // runs 60 times per second, while the game is on
  // check here what is happening: touched a coin? lost?

};



/*  -------------------------  CALL FUNCTIONS  --------------------------  */

// Call: make the functions run. Without these lines, nothing happens.

Keyboard.onHold({   // while a key is held down, runs its function
  left: function () {
    // make the player move with the arrow keys

  },
  right: function () {

  }
});

Game.startGame(start);   // starts the game: runs start() and turns the game on
Game.onUpdate(run);      // runs run() 60 times per second
