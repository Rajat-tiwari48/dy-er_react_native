
import { GET_STATUS_MEDIA } from "./StatusContants"

export const onSelectMedia = (data: any) => {
    return {
        type: GET_STATUS_MEDIA,
        data
    }
}
