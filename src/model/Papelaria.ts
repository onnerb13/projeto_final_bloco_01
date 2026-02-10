import Produto from "./Produto"

export default class Papelaria extends Produto{
    private _composicao: string;


	  constructor(id: number, nome: string, preco: number, composicao: string) {
        super(id, nome, 2, preco);
        this._composicao = composicao;
    }    

    /**
     * Getter composicao
     * @return {number}
     */
	public get composicao(): string {
		return this._composicao;
	}

    /**
     * Setter composicao
     * @param {number} value
     */
	public set composicao(value: string) {
		this._composicao = value;
	}

    
    public visualizar(): void {
        super.visualizar();
        console.log(`   Composicao: ${this._composicao}`);
        console.log(`***************************** \n` );
    }

}