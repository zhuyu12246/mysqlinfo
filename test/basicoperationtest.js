// 数据库基本操作测试

const operation = require("../index")
const mdb = operation.dbconnect('127.0.0.1','root','b214820417','nodetest')
/*查询*/
// operation.datafind(数据库对象,表名)
// operation.datafind(mdb, "users")
//     .then((res) => {
//         console.log(res);
//     })
//     .catch((err) => {
//         console.error(err);
//     });

//operation.datafindfilter(数据库对象,表名，查询条件)
// operation.datafindfilter(mdb,"users","id = 3")
//     .then((res) => {
//         console.log(res);
//     })
//     .catch((err) => {
//         console.error(err);
//     });


/*删除*/
//operation.datadeletefilter(数据库对象,表名，删除条件)
// operation.deletefilter(mdb,"users","id = 7")
//     .then((res) => {
//         console.log(res);
//     })
//     .catch((err) => {
//         console.error(err);
//     });


/*增加*/
// operation.dataadd(数据库对象,表名，添加数据对象)
// operation.dataadd(mdb,"users",{username:'test',password:'123456'})
//     .then((res) => {
//         console.log(res);
//     })
//     .catch((err) => {
//         console.error(err);
//     });


/*修改*/
// operation.dataupdate(数据库对象,表名,修改数据对象,过滤条件)
// operation.dataupdate(mdb,"users",{username:'updatesucess',password:'1111'},'id = 10')
//     .then((res) => {
//         console.log(res);
//     })
//     .catch((err) => {
//         console.error(err);
//     });
