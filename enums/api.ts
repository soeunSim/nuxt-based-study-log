export enum ResponseCode {
    SUCCESS = "S001", // NOTE : 성공
    EMPTY_PARAMTER = "E001", // NOTE : 파라미터 값이 존재하지 않습니다.
    INVALID_PARAMTER = "E002", // NOTE : 파라미터 값이 유효하지 않습니다.
    EMPTY_DATA = "E003", // NOTE : 데이터가 존재하지 않습니다.
    EXISTS_DATA = "E004", // NOTE : 데이터가 이미 존재합니다.
    DUPLICATE_DATA = "E005", // NOTE : 중복된 데이터가 존재합니다.
    DATA_EXCEL_ERROR = "E701", // NOTE : 엑셀 데이터에 문제가 발생했습니다.
    EMPTY_EXCEL_FILE = "E702", // NOTE : 엑셀 파일이 존재하지 않습니다.
    CUSTOM_MESSAGE = "E997",
    EMPTY_PROCESS = "E998", // NOTE : 존재하는 않은 프로세스 입니다.
    SERVICE_ERROR = "E999", // NOTE : 서비스 오류가 발생했습니다.
}
