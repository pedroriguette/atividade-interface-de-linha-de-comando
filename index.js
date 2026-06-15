const readline = require("node:readline")
const fs = require("node:fs")
const path = require("node:path")

const notesDir = path.join(__dirname, "notes")




const rl = readline.createInterface({ input: process.stdin, output: process.stdout })

function createPathNote() {
    const existNotesDir = fs.existsSync(notesDir)
    if (!existNotesDir) {
        console.log("Criando arquivo...")
        const dirPath = fs.mkdirSync(notesDir)
        console.log(`Arquivo Criado: ${path.resolve(notesDir)}`)
    }
}



async function createAnnotation(response) {
    rl.question("Qual o nome do arquivo de anotações ? ", (fileName) => {
        const fileNamePath = `./${fileName}.txt`
        const filePath = path.join(notesDir, fileNamePath)
        const existDirNote = fs.existsSync(filePath)
        if (!existDirNote || !fileName === "") {
            rl.question("Escreva suas anotações: ", (annotations) => {
                fs.appendFileSync(filePath, annotations, "utf-8")
                console.log(`O arquivo foi criado e está em ${filePath}`)
                askForNextAction()
            })
        } else {
            console.log("Escreva um arquivo existente. ")
        }
        askForNextAction()
    })

}

function listFilesCreated() {
    const dirNotesFiles = fs.readdirSync(notesDir, "utf-8")
    if (dirNotesFiles.length > 0) {
        console.log(dirNotesFiles)
        return dirNotesFiles
    } else {
        console.log("Ainda não existe arquivos na pasta notes, crie um arquivo")
    }
}

function readAnnotation() {
    const listFile = listFilesCreated()
    if (listFile.length > 0) {
        const file = rl.question(`Qual arquivo você deseja ler? \n ${[listFile]}\n`, (file) => {
            const existFile = fs.existsSync(path.join(notesDir, file))
            if (existFile) {
                listFile.forEach((fileName) => {
                    if (fileName === file) {
                        const content = fs.readFileSync(`${notesDir}/${file}`, "utf-8")
                        console.log(`Conteúdo: \n \n ${content}`)
                    }
                })
            } else {
                console.log(`Arquivo não existe ${notesDir}`)
            }
            askForNextAction()
        })
    }
}

function deleteAnnotation() {
    const listFile = listFilesCreated()
    if (listFile.length > 0) {
        const file = rl.question(`Qual arquivo você deseja excluir? \n ${[listFile]}\n`, (file) => {
            const existFile = fs.existsSync(path.join(notesDir, file))
            if (!existFile) {
                console.log(`O arquivo não existe em ${notesDir}`)
            } else {
                fs.unlinkSync(`./notes/${file}`)
                console.log(`O Arquivo foi excluido e não existe em ${notesDir}`)
            }
            askForNextAction()
        })

    }
}

function askForNextAction() {
    rl.question("Você deseja continuar ? (s/n) ", (res) => {
        if (res.toLowerCase() === 's') {
            main()
        } else {
            console.log("Encerrando...")
            rl.close()
            process.exit(0)
        }
    })


}

async function main() {
    createPathNote()
    console.log("-----------------------------")
    console.log("Notas Rapidas no termina 1.0v")
    console.log("-----------------------------")
    console.log("1 - Criar Anotaçoes")
    console.log("2 - Listar todos os arquivos Salvos")
    console.log("3 - Ler uma Anotação")
    console.log("4 - Excluir uma Anotação")
    console.log("5 - Sair")

    rl.question("Digite o número da opção desejada: ", (question) => {
        switch (question) {
            case "1":
                createAnnotation()
                break
            case "2":
                listFilesCreated()
                askForNextAction()
                break
            case "3":
                readAnnotation()
                break
            case "4":
                deleteAnnotation()
                break
            case "5":
                console.log("Saindo...")
                rl.close()
                process.exit(0)
                break
            default:
                console.log("Opção inválida")
                askForNextAction()
        }
    })



}
main()