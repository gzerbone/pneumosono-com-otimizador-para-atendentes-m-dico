import React, { useState } from 'react';
import OptionButton from './OptionButton';

interface SymptomFormProps {
  onSubmit: (symptoms: string) => void;
  onBack: () => void;
  disabled?: boolean;
}

const SymptomForm: React.FC<SymptomFormProps> = ({ onSubmit, onBack, disabled }) => {
  const [symptoms, setSymptoms] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (symptoms.trim().length < 10) {
      setError('Por favor, descreva seus sintomas com um pouco mais de detalhe (mínimo 10 caracteres).');
      return;
    }
    setError('');
    onSubmit(symptoms);
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 space-y-4">
      <div className="space-y-2">
        <div>
          <label htmlFor="symptoms" className="block text-xs font-medium text-gray-600 mb-1">
            Descrição dos Sintomas
          </label>
          <textarea
            id="symptoms"
            rows={4}
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            disabled={disabled}
            className="form-input"
            placeholder="Ex: Estou com tosse seca há uma semana e sinto falta de ar ao caminhar..."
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

export default SymptomForm;