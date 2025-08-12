import React, { useState } from 'react';
import type { UserData } from '../types';
import OptionButton from './OptionButton';

interface UserInfoFormProps {
  onSubmit: (data: UserData) => void;
  onBack: () => void;
  disabled?: boolean;
}

const UserInfoForm: React.FC<UserInfoFormProps> = ({ onSubmit, onBack, disabled }) => {
  const [name, setName] = useState('');
  const [cpf, setCpf] = useState('');
  const [error, setError] = useState('');

  const handleCpfChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const formattedCpf = value
      .replace(/\D/g, '')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    setCpf(formattedCpf.slice(0, 14));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 3) {
      setError('Por favor, insira um nome válido.');
      return;
    }
    if (cpf.length !== 14) {
      setError('Por favor, insira um CPF válido (11 dígitos).');
      return;
    }
    setError('');
    onSubmit({ name, cpf });
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 space-y-4">
      <div className="space-y-3">
        <div>
          <label htmlFor="name" className="block text-xs font-medium text-gray-600 mb-1">Nome Completo</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={disabled}
            className="form-input"
            placeholder="Seu nome completo"
            required
          />
        </div>
        <div>
          <label htmlFor="cpf" className="block text-xs font-medium text-gray-600 mb-1">CPF</label>
          <input
            type="text"
            id="cpf"
            value={cpf}
            onChange={handleCpfChange}
            disabled={disabled}
            className="form-input"
            placeholder="000.000.000-00"
            required
          />
        </div>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <div className="grid grid-cols-2 gap-3 pt-2">
        <OptionButton label="Voltar" onClick={onBack} variant="secondary" disabled={disabled} type="button" />
        <OptionButton label="Continuar" onClick={() => {}} disabled={disabled} type="submit" />
      </div>
    </form>
  );
};

export default UserInfoForm;