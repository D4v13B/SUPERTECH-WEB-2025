import { apiFetch } from '../apiConfig';
import { HomePageInfo } from './../../data/products';

export const getHomePageInfo = async (): Promise<HomePageInfo> => {
  return apiFetch("homePage.php");
};
