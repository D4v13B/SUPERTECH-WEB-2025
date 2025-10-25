export interface InfoEmpresa {
  empresa: Empresa;
  sucursales: Sucursale[];
}

export interface Empresa {
  empr_id: number;
  empr_nombre: string;
  empr_ubicacion: string;
  empr_eslogan: string;
  empr_foto: string;
  empr_ruc: string;
  empr_web: string;
  empr_instagram: string;
  empr_whatsapp: string;
}

export interface Sucursale {
  sucu_id: number;
  sucu_nombre: string;
  sucu_direccion: string;
  sucu_whatsapp: string;
  sucu_foto: string;
}
