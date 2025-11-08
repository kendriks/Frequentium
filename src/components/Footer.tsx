import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaFutbol } from 'react-icons/fa';
import logo from '../assets/logo.png';

const Footer: React.FC = () => {

    return (
        <footer className="bg-gray-800 text-white mt-auto">
            <div className="max-w-6xl mx-auto px-6 py-8">
                {/* seção principal */}
                <div className="grid md:grid-cols-3 gap-8">
                    {/* informações sobre o projeto */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <img src={logo} alt="Frequentium Logo" className="h-10 w-10" />
                            <h3 className="text-xl font-bold">Frequentium</h3>
                        </div>
                        <p className="text-gray-300 text-sm leading-relaxed">
                            Sistema de gerenciamento de horas complementares para os alunos que participam do programa <a href='https://meu-racha.vercel.app/' className='underline'>Meu Racha</a>
                        </p>
                        <div className="flex items-center gap-2 text-gray-400 text-sm">
                            <FaFutbol className="text-green-500" />
                            <span>Versão 1.0.0</span>
                        </div>
                    </div>

                    {/* seção de links rápidos */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-semibold">Links Rápidos</h4>
                        <div className="space-y-2">
                            <a 
                                href="/" 
                                className="block text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                            >
                                Dashboard Principal
                            </a>
                            <a 
                                href="/jogos" 
                                className="block text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                            >
                                Gerenciar Jogos
                            </a>
                        </div>
                    </div>

                    {/* seção de contato e redes sociais */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-semibold">Contato</h4>
                        <div className="space-y-3">
                            <div className="flex items-center gap-3">
                                <FaEnvelope className="text-blue-400" />
                                <span className="text-gray-300 text-sm">luizedu@alu.ufc.br</span>
                            </div>
                            <div className="flex gap-4 mt-4">
                                <a 
                                    href="https://github.com/Eduardo-Lima-Dev" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="text-gray-400 hover:text-white transition-colors duration-200"
                                    title="GitHub"
                                >
                                    <FaGithub size={20} />
                                </a>
                                <a 
                                    href="https://www.linkedin.com/in/luiz-eduardo12/" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="text-gray-400 hover:text-blue-400 transition-colors duration-200"
                                    title="LinkedIn"
                                >
                                    <FaLinkedin size={20} />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
