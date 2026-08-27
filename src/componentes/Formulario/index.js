import { useState } from 'react';
import Botao from '../Botao';
import CampoTexto from '../CampoTexto';
import ListaSuspensa from '../ListaSuspensa';
import './Formulario.css';

const Formulario = (props) => {

    const [nome, setNome] = useState('')
    const [cargo, setCargo] = useState('')
    const [imagem, setImagem] = useState('')
    const [time, setTime] = useState('')

    const aoSalvar = (evento) => {
        evento.preventDefault()
        props.aoColaboradorCadastrado({
            nome,
            cargo,
            imagem,
            time,
        })
        setNome('')
        setCargo('')
        setImagem('')
        setTime('')
    }

    return (
        <section className="formulario">
            <form onSubmit={aoSalvar}>
                <h2>Preencha os dados para criar o card do colaborador</h2>
                <CampoTexto
                    obrigatorio
                    label="Nome"
                    placeholder="Digite seu nome"
                    valor={nome}
                    aoAlterado={setNome} />
                <CampoTexto
                    obrigatorio
                    label="Cargo"
                    placeholder="Digite seu cargo"
                    valor={cargo}
                    aoAlterado={setCargo} />
                <CampoTexto
                    label="Imagem"
                    placeholder="Digite a URL da imagem"
                    valor={imagem}
                    aoAlterado={setImagem} />
                <ListaSuspensa
                    obrigatorio
                    label="Time"
                    itens={props.times}
                    valor={time}
                    aoAlterado={setTime} />
                <Botao>Criar Card</Botao>
            </form>
        </section>
    )
}

export default Formulario;
