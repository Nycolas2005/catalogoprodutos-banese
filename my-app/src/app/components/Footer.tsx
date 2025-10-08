import React from "react";

function Footer(){
    return(
       <footer className="bg-white dark:bg-gray-800 py-8">
        <div className="container mx-auto px-4 text-center">
            <p className="text-gray-600 dark:text-gray-400 ">
               Code Dojo - Next.js com Fake Store API
            </p>
            <p className="text-gray-600 dark:text-gray-400">
               Dados fornecidos por{" "}
            <a  
              href="https://fakestoreapi.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              FakeStoreAPI
            </a>
            </p>
        </div>
       </footer> 
    )
}

export default Footer;