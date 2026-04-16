import React, { useState } from 'react';
import './App.css';

const IMC_TABLE = [
  { min: 0,    max: 18.4, label: 'Abaixo do Peso',    color: '#3b9edd', emoji: '🧊' },
  { min: 18.5, max: 24.9, label: 'Peso Normal',        color: '#4caf7d', emoji: '✅' },
  { min: 25.0, max: 29.9, label: 'Sobrepeso',          color: '#f5a623', emoji: '⚠️' },
  { min: 30.0, max: 34.9, label: 'Obesidade Grau I',   color: '#e8724a', emoji: '🔶' },
  { min: 35.0, max: 39.9, label: 'Obesidade Grau II',  color: '#d94f4f', emoji: '🔴' },
  { min: 40.0, max: Infinity, label: 'Obesidade Grau III', color: '#9b2335', emoji: '🆘' },
];

function getClassification(imc) {
  return IMC_TABLE.find((row) => imc >= row.min && imc <= row.max);
}

function App() {
  const [altura, setAltura] = useState('');
  const [peso, setPeso] = useState('');
  const [resultado, setResultado] = useState(null);
  const [erro, setErro] = useState('');
  const [animating, setAnimating] = useState(false);

  const calcular = (e) => {
    e.preventDefault();
    setErro('');

    const alturaNum = parseFloat(altura);
    const pesoNum = parseFloat(peso);

    if (!alturaNum || !pesoNum || alturaNum <= 0 || pesoNum <= 0) {
      setErro('Por favor, insira valores válidos para altura e peso.');
      setResultado(null);
      return;
    }

    if (alturaNum < 0.5 || alturaNum > 3.0) {
      setErro('Altura deve estar entre 0,5 m e 3,0 m.');
      setResultado(null);
      return;
    }

    if (pesoNum < 1 || pesoNum > 500) {
      setErro('Peso deve estar entre 1 kg e 500 kg.');
      setResultado(null);
      return;
    }

    const imc = pesoNum / (alturaNum * alturaNum);
    const classificacao = getClassification(imc);

    setAnimating(true);
    setTimeout(() => setAnimating(false), 600);
    setResultado({ imc: imc.toFixed(2), classificacao });
  };

  const limpar = () => {
    setAltura('');
    setPeso('');
    setResultado(null);
    setErro('');
  };

  return (
    <div className="app-bg">
      <div className="container">
        {/* Header */}
        <header className="header">
          <div className="header-icon">⚖️</div>
          <h1>Calculadora de IMC</h1>
          <p>Índice de Massa Corporal — Descubra sua classificação</p>
        </header>

        {/* Form */}
        <form className="form-card" onSubmit={calcular}>
          <div className="input-group">
            <label htmlFor="altura">
              📏 Altura <span className="label-hint">(em metros, ex: 1.75)</span>
            </label>
            <input
              id="altura"
              type="number"
              step="0.01"
              min="0.5"
              max="3.0"
              placeholder="1.75"
              value={altura}
              onChange={(e) => setAltura(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label htmlFor="peso">
              🏋️ Peso <span className="label-hint">(em quilogramas, ex: 70)</span>
            </label>
            <input
              id="peso"
              type="number"
              step="0.1"
              min="1"
              max="500"
              placeholder="70"
              value={peso}
              onChange={(e) => setPeso(e.target.value)}
            />
          </div>

          {erro && <p className="erro-msg">⚠️ {erro}</p>}

          <div className="btn-row">
            <button type="submit" className="btn btn-primary">
              Calcular IMC
            </button>
            <button type="button" className="btn btn-secondary" onClick={limpar}>
              Limpar
            </button>
          </div>
        </form>

        {/* Result */}
        {resultado && (
          <div
            className={`result-card ${animating ? 'pop-in' : ''}`}
            style={{ '--accent': resultado.classificacao.color }}
          >
            <div className="result-emoji">{resultado.classificacao.emoji}</div>
            <p className="result-label">Seu IMC é</p>
            <h2 className="result-value">{resultado.imc}</h2>
            <div
              className="result-badge"
              style={{ background: resultado.classificacao.color }}
            >
              {resultado.classificacao.label}
            </div>
          </div>
        )}

        {/* Table */}
        <div className="table-card">
          <h2>📊 Tabela de Classificação</h2>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>IMC</th>
                  <th>Classificação</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {IMC_TABLE.map((row, i) => {
                  const isActive =
                    resultado &&
                    parseFloat(resultado.imc) >= row.min &&
                    parseFloat(resultado.imc) <= row.max;

                  const range =
                    row.max === Infinity
                      ? `≥ ${row.min}`
                      : i === 0
                      ? `< ${row.max + 0.1}`
                      : `${row.min} – ${row.max}`;

                  return (
                    <tr key={i} className={isActive ? 'active-row' : ''}>
                      <td>
                        <span
                          className="imc-range"
                          style={{ borderColor: row.color }}
                        >
                          {range}
                        </span>
                      </td>
                      <td>{row.label}</td>
                      <td>
                        <span
                          className="status-dot"
                          style={{ background: row.color }}
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <footer className="footer">
          <p>
            Desenvolvido com <span>❤️</span> para o curso de ReactJS — EBAC
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
