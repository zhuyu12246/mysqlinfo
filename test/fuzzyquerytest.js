// 模糊查询测试

const operation = require("../index")
const mdb = operation.dbconnect('127.0.0.1','root','b214820417','nodetest')

/*模糊查询包含此字段的所有数据*/
// operation.datalikeinclude(数据库对象,数据表,模糊匹配对应字段名字,模糊查询匹配值)
// operation.datalikeinclude(mdb, "users","username","白")
//     .then((res) => {
//         console.log(res);
//     })
//     .catch((err) => {
//         console.error(err);
//     });

/*模糊查询包含此字段开头的所有数据*/
// operation.datalikebegin(数据库对象,数据表,模糊匹配对应字段名字,模糊查询匹配值)
// operation.datalikebegin(mdb, "users","username","白")
//     .then((res) => {
//         console.log(res);
//     })
//     .catch((err) => {
//         console.error(err);
//     });
