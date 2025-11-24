/**
 * Salva um item no localStorage
 */
export const salvarNoLocalStorage = <T>(chave: string, valor: T): void => {
  try {
    localStorage.setItem(chave, JSON.stringify(valor));
  } catch (erro) {
    console.error('Erro ao salvar no localStorage:', erro);
  }
};

/**
 * Obtém um item do localStorage
 */
export const obterDoLocalStorage = <T>(chave: string): T | null => {
  try {
    const item = localStorage.getItem(chave);
    return item ? JSON.parse(item) : null;
  } catch (erro) {
    console.error('Erro ao obter do localStorage:', erro);
    return null;
  }
};

/**
 * Remove um item do localStorage
 */
export const removerDoLocalStorage = (chave: string): void => {
  try {
    localStorage.removeItem(chave);
  } catch (erro) {
    console.error('Erro ao remover do localStorage:', erro);
  }
};

/**
 * Salva um item no sessionStorage
 */
export const salvarNoSessionStorage = <T>(chave: string, valor: T): void => {
  try {
    sessionStorage.setItem(chave, JSON.stringify(valor));
  } catch (erro) {
    console.error('Erro ao salvar no sessionStorage:', erro);
  }
};

/**
 * Obtém um item do sessionStorage
 */
export const obterDoSessionStorage = <T>(chave: string): T | null => {
  try {
    const item = sessionStorage.getItem(chave);
    return item ? JSON.parse(item) : null;
  } catch (erro) {
    console.error('Erro ao obter do sessionStorage:', erro);
    return null;
  }
};

/**
 * Remove um item do sessionStorage
 */
export const removerDoSessionStorage = (chave: string): void => {
  try {
    sessionStorage.removeItem(chave);
  } catch (erro) {
    console.error('Erro ao remover do sessionStorage:', erro);
  }
};