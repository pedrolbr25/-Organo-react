import Banner from './componentes/Banner';
import Formulario from './componentes/Formulario';

function App() {

const [colaboradores, setColaboradores] = useState([])
const aoNovoColaboradorAdicionar = (colaborador) => {
  setColaboradores([...colaboradores,colaborador])
}

  return (
    <div className="App">
      <Banner />
      <Formulario aoColaboradorCadastrado={colaborador => aoNovoColaboradorAdicionar(colaborador)} />

      {times.map(time => <time 
       key={time.nome}
       nome={time.nome}
       corPrimaria={time.corPrimaria}
       corSecundaria={time.corSecundaria}
       colaboradores={colaboradores.filter(colaborador => colaborador.time === time.nome)}
     />)} 
     
    </div>
  );
}

export default App;
