import Produto from "./Produto"

export default class Papelaria extends Produto{
    private _composicao1: string;


	  constructor(id: number, nome: string, preco: number, composicao1: string) {
        super(id, nome, 2, preco);
        this._composicao1 = composicao1;
    }    

    /**
     * Getter composicao1
     * @return {number}
     */
	public get composicao1(): string {
		return this._composicao1;
	}

    /**
     * Setter composicao1
     * @param {number} value
     */
	public set composicao1(value: string) {
		this._composicao1 = value;
	}

    
    public visualizar(): void {
        super.visualizar();
        console.log(`   Composicao: ${this._composicao1}`);
        console.log(`***************************** \n` );
    }

}