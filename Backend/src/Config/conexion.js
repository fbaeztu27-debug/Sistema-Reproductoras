const odbc = require('odbc');

const config = {
    user: 'web01',
    password: 'Pa$$w0rd',
    server: '190.223.54.188',
    database: 'PRINCIPAL'
};

const connectionString = `
    DRIVER={SQL Server};
    SERVER=${config.server};
    DATABASE=${config.database};
    UID=${config.user};
    PWD=${config.password};
`;  

async function conectar() {
    try {
        const connection = await odbc.connect(connectionString);
        console.log('Conexión exitosa a SQL Server 2008 con ODBC');
        return connection;
    } catch (error) {
        console.error('Error al conectar:', error);
        return null;
    }
}
module.exports = { conectar };
