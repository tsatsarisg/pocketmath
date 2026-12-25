import { BASE_PATH } from '@/shared/site'

export const LANGUAGE_KEY = 'i18nextLng'

/**
 * On Greek pages, before the first paint: someone who chose English goes to the English address.
 * Not for the 404 page, which has no English address and would redirect forever.
 */
export const SAVED_LANGUAGE_SCRIPT = `try{if(localStorage.getItem('${LANGUAGE_KEY}')==='en')location.replace(location.pathname.replace('${BASE_PATH}','${BASE_PATH}/en').replace(/\\/$/,'')+location.search+location.hash)}catch{}`
