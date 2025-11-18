interface Developer<T> {
    name: string;
    salary: number;
    device:{
        brand: string;
        model: string;
        releasedYear: string;
    };

    smartWatch: T;
};


interface BrandCharaWatch {
    heartRate: string;
    stopWatch: boolean;
}


interface AppleWatch{
     heartRate: string;
    callSupport: boolean;
    calculator: boolean;
    AiFeature: boolean;
    
}
const poorDeveloper : Developer<BrandCharaWatch> = {
    name: 'Mr. Poor',
    salary: 20,
    device: {
        brand: 'lenovo',
        model: 'A21',
        releasedYear: "2001"

    },
    smartWatch: {
        heartRate: '120',
        stopWatch: true,
    }
}

// -------------Rich Developer-------------

const richDeveloper : Developer <AppleWatch> = {
    name: 'Mr. Rich',
    salary: 100,
    device: {
        brand: 'Apple',
        model: 'A50',
        releasedYear: "2021"

    },
    smartWatch: {
        heartRate: '150',
         callSupport: true,
    calculator: true,
    AiFeature: true
    }
};

const add = (num1: number, num2: number = 0) => num1 + num2;

add (2);