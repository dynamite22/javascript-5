// object literals

// const blogs = [
//     {title: 'why mac and cheese rules', likes: 30},
//     {title: '10 things to make with marmite', likes: 50}
// ];

// console.log(blogs);

// let user = {
//     name: 'crystal',
//     age: 30,
//     email: 'dynamic@learning.co.uk',
//     location: 'bermuda',
//     blogs: [
//         {title: 'why mac and cheese rules', likes: 30},
//         {title: '10 things to make with marmite', likes: 50}
//     ],
//     login(){
//         console.log('the user logged in');
//     },
//     logout(){
//         console.log('the user logged out');
//     },
//     logblogs(){
//         //console.log(this.blogs);
//         console.log('this user has written follwing blog:');
//         this.blogs.forEach(blog => {
//             console.log(blog.title, blog.likes);
//         })
//     }
// };

// console.log(user);
// console.log(user.name);

// // user.age = 35;
// console.log(user.age);

// console.log(user['location']);
// user['name'] = 'ryu';
// console.log(user['name']);

// console.log(typeof user);

// user.login();
// user.logout();

// user.logblogs();
// console.log(this);

// Math object(built in)

// console.log(Math);
// console.log(Math.PI);
// console.log(Math.E);

// const area = 7.7;

// console.log(Math.round(area));
// console.log(Math.floor(area));
// console.log(Math.ceil(area));
// console.log(Math.trunc(area));

// // random numbers
// const random = Math.random();

// console.log(random);
// console.log(Math.round(random*100));

// primitive values

// let scoreOne = 50;
// let scoreTwo = scoreOne;

// console.log(`scoreOne: ${scoreOne}`, `scoreTwo: ${scoreTwo}`);

// scoreOne = 100;
// console.log(`scoreOne: ${scoreOne}`, `scoreTwo: ${scoreTwo}`);

//reference values

const userOne = {name: 'ryu', age: 30};
const userTwo = userOne;

console.log(userOne, userTwo);

userOne.name = 'david';
console.log(userOne, userTwo);

