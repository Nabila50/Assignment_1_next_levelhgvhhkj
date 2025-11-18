const friends = ['Rahim', 'Karim']

const schoolFriends = ['pintu', 'chintu', 'bulbul'];

const collegeFriends = ['Mr. Smart', 'Mr. very very smart'];

friends.push(...schoolFriends);
friends.push(...collegeFriends);

console.log(friends);

const user = { name: 'Nabila', phoneNo:'019929290'};

const otherInfo = { hobby: 'Outing', favouriteColor: 'Black'};

const userInfo = {...user, ...otherInfo};

console.log(userInfo);

// ?---------------------- Rest Operator--------------------

const sendInvite = (...friends: string[]) =>{
    friends.forEach((friend: string) => console.log(`send invitation to ${friend}`))
}

sendInvite('pintu', 'cintu', 'bulbul')