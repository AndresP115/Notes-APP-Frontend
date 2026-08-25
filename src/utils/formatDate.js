import { format } from 'date-fns';
import { es } from 'date-fns/locale';

const formatData = (isoString) => {
    const date = new Date(isoString)
    return format(date, "dd 'de' MM 'de' yyyy", {locale: es})
}

export default formatData;