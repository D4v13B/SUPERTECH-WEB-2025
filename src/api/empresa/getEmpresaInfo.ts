import { InfoEmpresa } from '../../data/empresa';
import { apiFetch } from '../apiConfig';

export const getEmpresaInfo = async (): Promise<InfoEmpresa> => {
  return apiFetch("empresa.php");
};
