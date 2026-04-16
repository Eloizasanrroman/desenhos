let desenhos = [
    "Turma da Monica", "Patrulha Canina", "O Show da Luna", "Moranguinho", "Shimmer e Shine"
]

const qtde = desenhos.length
console.log(`Minha lista tem ${qtde} desenhos`)

const desenhosExiste = desenhos.includes(`Patrulha Canina`)
console.log(`O desenho Patrulha Canina existe na lista? ${desenhosExiste}`)

desenhos.push(`Dora Aventureira`)
console.log(`Lista atualizada ${desenhos}`)

desenhos.unshift(`Tom e Jerry`)
console.log(`Lista atualizada ${desenhos}`)

desenhos.splice(6, 1)
console.log(`Lista atualizada ${desenhos}`)