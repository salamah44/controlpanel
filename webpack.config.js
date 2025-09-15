const path = require('path'); 
const HtmlWebpackPlugin = require('html-webpack-plugin'); 
const { CleanWebpackPlugin } = require('clean-webpack-plugin'); 
const MiniCssExtractPlugin = require('mini-css-extract-plugin'); 
const OptimizeCSSAssetsPlugin = require('optimize-css-assets-webpack-plugin'); 

module.exports = {
    entry: {
        'main':      './src/index.js', 
        'js/banner': './src/assets/js/banner.js', 
        'js/tabs': './src/assets/js/tabs.js', 
        'js/upload': './src/assets/js/upload.js', 
        'js/chart': './src/assets/js/chart.js', 
    },

    output: {
        publicPath: '/',
        path: path.join(__dirname, "/dist"), 
        filename: '[name].js', 
    }, 

    devServer: {
        contentBase: path.join(__dirname, "/dist"), 
        port: 8081, 
        writeToDisk: true, 
    }, 

    module: {
        rules: [
            {
                test: /\.html$/, 
                use: [
                    {
                        loader: 'html-loader', 
                    }
                ]
            }, 

            {
                test: /\.js$/, 
                exclude: /node_modules/, 
                use: {
                    loader: "babel-loader", 
                    options: {
                        presets: ['@babel/preset-env']
                    }
                }
            }, 

            {
                test: /\.(sa|sc|c)ss$/, 
                use: [
                    MiniCssExtractPlugin.loader, 
                    'css-loader', 
                    'postcss-loader',
                    'sass-loader'
                ]
            }, 

            {
                test: /\.(svg|eot|woff|woff2|ttf)$/, 
                exclude: /images/, 
                use: [
                    {
                        loader: 'file-loader', 
                        options: {
                            name: '[name].[ext]', 
                            outputPath: "fonts", 
                        }, 
                    }
                ]
            }, 

            {
                test: /\.(png|svg|jpe?g|gif)$/, 
                exclude: /fonts/, 
                use: [
                    {
                        loader: "file-loader", 
                        options: {
                            name: '[name].[ext]', 
                            outputPath: "images", 
                        }
                    }
                ]
            }, 

        ]
    }, 

    plugins: [
        new CleanWebpackPlugin({ cleanStaleWebpackAssets: false }), 
        new OptimizeCSSAssetsPlugin({}), 
        new MiniCssExtractPlugin({
            filename: "css/styles.css"
        }), 
        new HtmlWebpackPlugin({
            filename: 'index.html', 
            template: './src/index.html', 
            chunks: ['main']
        }), 
        new HtmlWebpackPlugin({
            filename: 'components/button.html', 
            template: './src/components/button.html', 
            chunks: ['main']
        }), 
        new HtmlWebpackPlugin({
            filename: 'components/textfield.html', 
            template: './src/components/textfield.html', 
            chunks: ['main']
        }), 
        new HtmlWebpackPlugin({
            filename: 'components/card.html', 
            template: './src/components/card.html', 
            chunks: ['main']
        }),
        new HtmlWebpackPlugin({
            filename: 'components/banner.html', 
            template: './src/components/banner.html', 
            chunks: ['main', 'js/banner']
        }), 
        new HtmlWebpackPlugin({
            filename: 'components/list.html', 
            template: './src/components/list.html', 
            chunks: ['main']
        }), 
        new HtmlWebpackPlugin({
            filename: 'components/tabs.html', 
            template: './src/components/tabs.html', 
            chunks: ['main', 'js/tabs']
        }), 
        new HtmlWebpackPlugin({
            filename: 'components/upload.html', 
            template: './src/components/upload.html', 
            chunks: ['main', 'js/upload']
        }), 
        new HtmlWebpackPlugin({
            filename: 'components/help.html', 
            template: './src/components/help.html', 
            chunks: ['main']
        }), 
        new HtmlWebpackPlugin({
            filename: 'components/summary.html', 
            template: './src/components/summary.html', 
            chunks: ['main']
        }), 
        new HtmlWebpackPlugin({
            filename: 'components/actions.html', 
            template: './src/components/actions.html', 
            chunks: ['main']
        }), 
        new HtmlWebpackPlugin({
            filename: 'components/sidebar.html', 
            template: './src/components/sidebar.html', 
            chunks: ['main']
        }), 
        new HtmlWebpackPlugin({
            filename: 'components/table.html', 
            template: './src/components/table.html', 
            chunks: ['main']
        }), 
        new HtmlWebpackPlugin({
            filename: 'components/chart.html', 
            template: './src/components/chart.html', 
            chunks: ['main', 'js/chart']
        })
    ]
}

