-- ===========================================
-- 💾 BANCO DE DADOS: loja
-- ===========================================

CREATE DATABASE IF NOT EXISTS belzebubs CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE belzebubs;

-- ===========================================
-- 🧱 TABELA: produtos
-- ===========================================

CREATE TABLE IF NOT EXISTS produtos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    valor DECIMAL(10,2) NOT NULL,
    estoque INT NOT NULL,
    imagem VARCHAR(255),
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ===========================================
-- ✅ TESTE INICIAL (opcional)
-- ===========================================
INSERT INTO produtos (nome, valor, estoque, imagem)
VALUES 
('Teclado Mecânico RGB', 250.00, 15, 'https://www.techpowerup.com/img/M8a6GDIcvt2uBVIj.jpg'),
('Mouse Gamer', 120.00, 30, 'https://s.zst.com.br/cms-assets/2021/05/naga-pro.jpg'),
('Monitor Gamer', 350.00, 20, 'https://tse3.mm.bing.net/th/id/OIP.OOB3BFiqz3TtNNI74MG3aQHaFl?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3');