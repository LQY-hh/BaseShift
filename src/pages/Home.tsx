import React, { useState, useEffect } from 'react';

interface RadixValues {
  binary: string;
  octal: string;
  decimal: string;
  hexadecimal: string;
}

type RadixType = keyof RadixValues;

export default function Home() {
  const [values, setValues] = useState<RadixValues>({
    binary: '',
    octal: '',
    decimal: '',
    hexadecimal: '',
  });
  const [activeInput, setActiveInput] = useState<RadixType | null>(null);
  const [toastMessage, setToastMessage] = useState<string>('');

  const maxLength = 32;

  const validateInput = (value: string, type: RadixType): string => {
    let pattern: RegExp;
    switch (type) {
      case 'binary':
        pattern = /^[01]*$/;
        break;
      case 'octal':
        pattern = /^[0-7]*$/;
        break;
      case 'decimal':
        pattern = /^[0-9]*$/;
        break;
      case 'hexadecimal':
        pattern = /^[0-9a-fA-F]*$/;
        break;
      default:
        pattern = /^.*$/;
    }
    return value.split('').filter((char) => pattern.test(char)).join('');
  };

  const convertFromDecimal = (decimalValue: number): RadixValues => {
    return {
      binary: decimalValue.toString(2),
      octal: decimalValue.toString(8),
      decimal: decimalValue.toString(10),
      hexadecimal: decimalValue.toString(16).toUpperCase(),
    };
  };

  const handleInputChange = (newValue: string, type: RadixType) => {
    const filteredValue = validateInput(newValue.slice(0, maxLength), type);
    setActiveInput(type);

    if (filteredValue === '') {
      setValues({
        binary: '',
        octal: '',
        decimal: '',
        hexadecimal: '',
      });
      return;
    }

    let decimalValue: number;
    try {
      switch (type) {
        case 'binary':
          decimalValue = parseInt(filteredValue, 2);
          break;
        case 'octal':
          decimalValue = parseInt(filteredValue, 8);
          break;
        case 'decimal':
          decimalValue = parseInt(filteredValue, 10);
          break;
        case 'hexadecimal':
          decimalValue = parseInt(filteredValue, 16);
          break;
        default:
          return;
      }
      setValues(convertFromDecimal(decimalValue));
    } catch (error) {
      console.error('Conversion error:', error);
    }
  };

  const handleCopy = async (value: string) => {
    if (!value) return;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = value;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        textArea.remove();
      }
      setToastMessage('复制成功');
      setTimeout(() => setToastMessage(''), 1000);
    } catch (error) {
      console.error('Copy failed:', error);
    }
  };

  const handleClear = () => {
    setValues({
      binary: '',
      octal: '',
      decimal: '',
      hexadecimal: '',
    });
    setActiveInput(null);
  };

  const isInputEditable = (type: RadixType): boolean => {
    return activeInput === null || activeInput === type;
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">
          进制转换
        </h1>

        <div className="space-y-4">
          {/* 二进制 */}
          <div className="flex items-center gap-3">
            <span className="w-16 text-sm font-semibold text-gray-600 text-right">
              BIN
            </span>
            <input
              type="text"
              value={values.binary}
              onChange={(e) => handleInputChange(e.target.value, 'binary')}
              placeholder="0/1"
              className="flex-1 px-4 py-3 bg-gray-100 rounded-xl text-xl font-mono text-gray-800 outline-none focus:ring-2 focus:ring-blue-500"
              maxLength={maxLength}
              readOnly={!isInputEditable('binary')}
            />
            <button
              onClick={() => handleCopy(values.binary)}
              disabled={!values.binary}
              className="px-4 py-3 bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl text-sm font-medium text-gray-700 transition-colors"
            >
              复制
            </button>
          </div>

          {/* 八进制 */}
          <div className="flex items-center gap-3">
            <span className="w-16 text-sm font-semibold text-gray-600 text-right">
              OCT
            </span>
            <input
              type="text"
              value={values.octal}
              onChange={(e) => handleInputChange(e.target.value, 'octal')}
              placeholder="0-7"
              className="flex-1 px-4 py-3 bg-gray-100 rounded-xl text-xl font-mono text-gray-800 outline-none focus:ring-2 focus:ring-blue-500"
              maxLength={maxLength}
              readOnly={!isInputEditable('octal')}
            />
            <button
              onClick={() => handleCopy(values.octal)}
              disabled={!values.octal}
              className="px-4 py-3 bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl text-sm font-medium text-gray-700 transition-colors"
            >
              复制
            </button>
          </div>

          {/* 十进制 */}
          <div className="flex items-center gap-3">
            <span className="w-16 text-sm font-semibold text-gray-600 text-right">
              DEC
            </span>
            <input
              type="text"
              value={values.decimal}
              onChange={(e) => handleInputChange(e.target.value, 'decimal')}
              placeholder="0-9"
              className="flex-1 px-4 py-3 bg-gray-100 rounded-xl text-xl font-mono text-gray-800 outline-none focus:ring-2 focus:ring-blue-500"
              maxLength={maxLength}
              readOnly={!isInputEditable('decimal')}
            />
            <button
              onClick={() => handleCopy(values.decimal)}
              disabled={!values.decimal}
              className="px-4 py-3 bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl text-sm font-medium text-gray-700 transition-colors"
            >
              复制
            </button>
          </div>

          {/* 十六进制 */}
          <div className="flex items-center gap-3">
            <span className="w-16 text-sm font-semibold text-gray-600 text-right">
              HEX
            </span>
            <input
              type="text"
              value={values.hexadecimal}
              onChange={(e) => handleInputChange(e.target.value, 'hexadecimal')}
              placeholder="0-9, A-F"
              className="flex-1 px-4 py-3 bg-gray-100 rounded-xl text-xl font-mono text-gray-800 outline-none focus:ring-2 focus:ring-blue-500"
              maxLength={maxLength}
              readOnly={!isInputEditable('hexadecimal')}
            />
            <button
              onClick={() => handleCopy(values.hexadecimal)}
              disabled={!values.hexadecimal}
              className="px-4 py-3 bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl text-sm font-medium text-gray-700 transition-colors"
            >
              复制
            </button>
          </div>
        </div>

        {/* 清空按钮 */}
        <div className="mt-8">
          <button
            onClick={handleClear}
            className="w-full px-6 py-4 bg-blue-500 hover:bg-blue-600 text-white rounded-2xl text-lg font-semibold transition-colors shadow-lg"
          >
            一键清空
          </button>
        </div>
      </div>

      {/* Toast 提示 */}
      {toastMessage && (
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 px-6 py-3 bg-gray-800 text-white rounded-xl shadow-2xl animate-pulse">
          {toastMessage}
        </div>
      )}
    </div>
  );
}
