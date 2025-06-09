import path from "path";
import HtmlWebpackPlugin from "html-webpack-plugin";
// import CssMinimizerPlugin from "css-minimizer-webpack-plugin";

export default {
  entry: "./src/main.ts",
  output: {
    path: path.resolve("dist"),
    filename: "main.bundle.js",
    clean: true,
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: "./src/index.html",
      minify: {
        collapseWhitespace: true,
      },
    }),
  ],
  resolve: {
    extensions: ['.ts','.js', '.json'],
  },
  module: {
    rules: [
      {
        test: /\.ts$/i,
        use: "ts-loader",
      },
      {
        test: /\.html$/i,
        loader: "html-loader",
      },
      {
        test: /\.css$/i,
        use: [ "style-loader",
          "css-loader", 
        ],
      },
    ],
  },
  optimization: {
    minimize: true,
  },
};
