export class Tamagochi {
    nombre: string;
    hambre: number;
    energia: number;
    estadoAnimo: "feliz" | "normal" | "cansado" | "triste" | "muerto";
    vivo: boolean;

    constructor(nombre: string) {
        this.nombre = nombre;
        this.hambre = 50;
        this.energia = 50;
        this.estadoAnimo = "normal";
        this.vivo = true;
    }

    comer(esVeneno: boolean = false, energia = 10): void {
        if (!this.vivo) return;

        if (esVeneno) {
            this.morir();
            return;
        }

        this.energia += energia;
        this.hambre -= 20;

        this.limitarValores();
        this.actualizarEstado();
    }

    dormir(): void {
        if (!this.vivo) return;

        this.energia += 30;
        this.hambre += 10;

        this.limitarValores();
        this.actualizarEstado();
    }

    jugar(): void {
        if (!this.vivo) return;

        this.energia -= 20;
        this.hambre += 20;

        this.limitarValores();
        this.actualizarEstado();
    }

    mostrarEstado(): void {
        console.log("------ ESTADO ------");
        console.log(`Nombre: ${this.nombre}`);
        console.log(`Vivo: ${this.vivo}`);
        console.log(`Hambre: ${this.hambre}`);
        console.log(`Energía: ${this.energia}`);
        console.log(`Estado de ánimo: ${this.estadoAnimo}`);
        console.log("--------------------");
    }

    private actualizarEstado(): void {
        if (!this.vivo) {
            this.estadoAnimo = "muerto";
        } else if (this.energia > 70) {
            this.estadoAnimo = "feliz";
        } else if (this.energia > 40) {
            this.estadoAnimo = "normal";
        } else if (this.energia > 20) {
            this.estadoAnimo = "cansado";
        } else {
            this.estadoAnimo = "triste";
        }
    }

    private morir(): void {
        this.vivo = false;
        this.energia = 0;
        this.estadoAnimo = "muerto";
    }

    private limitarValores(): void {
        this.energia = Math.min(100, Math.max(0, this.energia));
        this.hambre = Math.min(100, Math.max(0, this.hambre));
    }
}

/* ========= EJEMPLO DE USO ========= */

const tamagochi = new Tamagochi("Firulais");

tamagochi.jugar();
tamagochi.comer(false); // comida normal
tamagochi.dormir();
tamagochi.mostrarEstado();

tamagochi.comer(true); // veneno
tamagochi.jugar();     // no hace nada
tamagochi.dormir();    // no hace nada
tamagochi.mostrarEstado();
