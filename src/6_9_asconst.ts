// ? As const assertion


// enum UserRoles {
//     Admin = 'Admin',
//     Editor = 'Editor',
//     Viewer = 'Viewer',
// }


const UserRoles = {
    Admin : 'Admin',
    Editor : 'Editor',
    Viewer : 'Viewer',
} as const;

// UserRoles.Admin = 'Nabila Nawshin'

const canEdit = (role: keyof typeof UserRoles) =>{
    if(role === UserRoles.Admin || role === UserRoles.Editor){
        return true;
    }
    else return false;
};

const isEditPermissable = canEdit('Admin');

console.log(isEditPermissable);