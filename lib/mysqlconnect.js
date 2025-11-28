// 连接mysql数据库

const mysql = require("mysql")

/**
 * @param {string} host -mysql地址
 * @param {string} user -mysql账号
 * @param {string} password -mysql密码
 * @param {string} database -数据库名字
 * @returns {dbtemp} -返回的数据库对象
 */
const db = (host,user,password,database) => {
    const dbtemp = mysql.createPool({
        host, // IP 地址
        user,// 账号
        password,// 密码
        database// 数据库
    })
    return dbtemp;
}

module.exports = db;