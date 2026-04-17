
import { useState } from 'react';
import gitLogo from '../assets/github.png'
import Input from '../components/Input';
import Button from '../components/Button';
import ItemRepo from '../components/ItemRepo';
import { api } from '../services/api';

import { Container } from './styles';

function App() {

  const [currentRepo, setCurrentRepo] = useState('');
  const [repos, setRepos] = useState([]);


  const handleSearchRepo = async () => {
  const repo = currentRepo.trim();

  if (!repo) {
    alert('Digite um repositório');
    return;
  }

  if (!repo.includes('/')) {
    alert('Use formato: usuario/repositorio');
    return;
  }

  try {
    const response = await api.get(`/repos/${repo}`);
    const data = response.data;

    const isExist = repos.find(r => r.id === data.id);

    if (isExist) {
      alert('Repositório já existe');
      return;
    }

    setRepos(prev => [...prev, data]);
    setCurrentRepo('');

  } catch (error) {
    console.log('ERRO AXIOS:', error); // 👈 IMPORTANTE
    alert('Repositório não encontrado');
  }
};

  const handleRemoveRepo = (id) => {
    console.log('Removendo registro', id);

    // utilizar filter.
  }


  return (
    <Container>
      <img src={gitLogo} width={72} height={72} alt="github logo"/>
      <Input value={currentRepo} onChange={(e) => setCurrentRepo(e.target.value)} />
      <Button onClick={handleSearchRepo}/>
      {repos.map(repo => <ItemRepo handleRemoveRepo={handleRemoveRepo} repo={repo}/>)}
    </Container>
  );
}

export default App;
