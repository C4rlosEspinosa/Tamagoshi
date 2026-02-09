import { Tamagochi } from "./Tamagochi";

const pou = new Tamagochi("Tamagotchi");

pou.comer(false, 10);
pou.mostrarEstado();

pou.jugar();
pou.dormir();
pou.mostrarEstado();

pou.comer(true); // veneno
pou.mostrarEstado();
