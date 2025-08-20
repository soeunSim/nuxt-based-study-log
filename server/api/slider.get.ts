export default defineEventHandler((event): ResponseStructure<ImageStructure[]> => {
    return {
        code: "S001",
        payload: [
            {
                src: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?q=80&w=2072&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                width: 2072,
                height: 1379,
            },
            {
                src: "https://plus.unsplash.com/premium_photo-1675432656807-216d786dd468?q=80&w=690&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                width: 690,
                height: 1027,
            },
            {
                src: "https://images.unsplash.com/photo-1495594059084-33752639b9c3?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                width: 880,
                height: 880,
            },
            {
                src: "https://images.unsplash.com/photo-1475809913362-28a064062ccd?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                width: 1470,
                height: 980,
            },
            {
                src: "https://images.unsplash.com/photo-1445820200644-69f87d946277?q=80&w=1972&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                width: 1972,
                height: 2968,
            },
        ],
    };
});
