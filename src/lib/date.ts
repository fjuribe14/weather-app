import dayjs from "dayjs";
import locale from "dayjs/locale/es";
import localizedFormat from "dayjs/plugin/localizedFormat";

dayjs.locale(locale);
dayjs.extend(localizedFormat);

export const formatDate = (date: Date, format: string) => {
  return dayjs(date).format(format);
};
