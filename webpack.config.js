const path = require("path");
const HtmlWebPackPlugin = require("html-webpack-plugin");


module.exports = {
    entry: "./src/index.js",
    output: {
        filename: "main.js",
        path: path.resolve(__dirname, "dist"),
        clean: true,
    },
    plugins: [
        new HtmlWebPackPlugin({
            template: "./src/template.html",
        }),    
    ],
    devServer: {
        watchFiles: ["./src/template.html"],
    },
    mode: "development",
};