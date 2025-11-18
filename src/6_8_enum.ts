// ! what is Enum in typescript?

// set of fixed string leteral ek jaiga rakhe

// type UserRoles = "Admin" | "Editor" | "Viewer";


enum UserRoles {
    Admin = 'Admin',
    Editor = 'Editor',
    Viewer = 'Viewer',
}

const canEdit = (role: (typeof UserRoles)[keyof typeof UserRoles]) =>{
    if(role === UserRoles.Admin || role === UserRoles.Editor){
        return true;
    }
    else return false;
};

const isEditPermissable = canEdit('Admin');

console.log(isEditPermissable);