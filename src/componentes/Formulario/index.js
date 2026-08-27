import CampoTexto from '../CampoTexto';
import ListaSuspensa from '../ListaSuspensa';
import './Formulario.css';

const Formulario = (props) => {
    const times = [

    ]

    const [nome, serNome] = useState('')
    const [cargo, serCargo] = useState('')
    const [imagem, serImagem] = useState('')
    const [time, setTime] = useState('')
    

    const aoSalvar = (evento) => {
        evento.preventDefault()
        props.aoColaboradorCadastrado({
            nome,
            cargo,
            imagem,
            time,
        })
    }

    return (
        <section className="formulario">
            <form onSubmit={aoSalvar}>
                <h2>Preencha os dados para criar o card do colaborador</h2>
                <CampoTexto 
                    label="Nome" 
                    placeholder="Digite seu nome"
                    valor={nome}
                    aoAlterado={serNome} />
                <CampoTexto 
                    label="Cargo" 
                    placeholder="Digite seu cargo"
                    valor={cargo}
                    aoAlterado={serCargo} />
                <CampoTexto 
                    label="Imagem" 
                    placeholder="Digite a URL da imagem"
                    valor={imagem}
                    aoAlterado={serImagem} />
                <ListaSuspensa 
                    label="Time" 
                    itens={times} 
                    valor={valor => setTimeout(valor)} />
                <botao>Criar Card</botao>
            </form>
        </section>
    )
}

export default Formulario;
