// Union meaning or (|)

type UserRole = 'admin' | 'user' | 'guest'

const getDashboard = (role: UserRole) =>{
    
    if(role === 'admin'){
        return 'Admin Dashboard'
    } 
    else if (role === 'user'){
        return 'user Dashboard'
    }
    else {
        return 'guest Dashboard'
    }
};

getDashboard('guest');

// Intersection: collect different element from different places.

type Employee = {
    id: string,
    name: string,
    phoneNo: string
    
}

type Manager = {
    designation: string,
    teamSize: number,

}

type EmployeeManager = Employee & Manager;

const ChowdhurySaheb: EmployeeManager ={
    id: '001',
    name: 'Chowdhury Saheb',
    phoneNo: '029302020',
    designation: 'Manager',
    teamSize: 12
}