const { resolve } = require('path');
const path=require('path');
const htmlWebpackPlugin=require('html-webpack-plugin')
module.exports={
    entry:["babel-polyfill","./src/js/index.js"],
    output:{
        filename:"js/bundle.js",
        path: resolve(__dirname,"dist")
    },
    module:{
        rules:[
            {
                test:/\.js$/,
                exclude:/node_modules/,
                use:{
                    loader: "babel-loader"
                }
            }
        ]
    },
    devServer:{
        contentBase:"./dist"
    },
    plugins:[new htmlWebpackPlugin({
        filename:"index.htm",
        template:"./src/index.htm"
    })]
    
}