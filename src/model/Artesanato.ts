import Produto from "./Produto";

export default class Artesanato extends Produto {
    private _material: string;


	  constructor(id: number, nome: string, preco: number, material: string) {
        super(id, nome, 1, preco);
        this._material = material;
    }    

    /**
     * Getter material
     * @return {number}
     */
	public get material(): string {
		return this._material;
	}

    /**
     * Setter material
     * @param {number} value
     */
	public set material(value: string) {
		this._material = value;
	}

    
    public visualizar(): void {
        super.visualizar();
        console.log(`   Tipo: ${this._material}`);
        console.log(`***************************** \n` );
    }

}