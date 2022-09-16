/* eslint-disable max-len */

import * as constants from './constants';

export const getPropsForPostgres = () => ([
  {
    key: {
      icon: 'icon-lock',
      name: 'Username',
      id: '100',
      shorthand: 'Username',
    },
    value: null,
    type: constants.DATA_CONFIG_TYPE_TEXT,
  },
  {
    key: {
      icon: 'icon-lock',
      name: 'Password',
      id: '101',
      shorthand: 'Password',
    },
    value: null,
    type: constants.DATA_CONFIG_TYPE_PASSWORD,
  },
  {
    key: {
      icon: 'icon-lock',
      name: 'Host',
      id: '102',
      shorthand: 'Host',
    },
    value: null,
    type: constants.DATA_CONFIG_TYPE_TEXT,
  },
  {
    key: {
      icon: 'icon-lock',
      name: 'Port',
      id: '103',
      shorthand: 'Port',
    },
    value: null,
    type: constants.DATA_CONFIG_TYPE_TEXT,
  },
  {
    key: {
      icon: 'icon-lock',
      name: 'Database Name',
      id: '104',
      shorthand: 'Database_Name',
    },
    value: null,
    type: constants.DATA_CONFIG_TYPE_TEXT,
  },
]);

export const getPropsForS3 = () => ([
  {
    key: {
      icon: 'icon-lock',
      name: 'Bucket Name',
      id: '200',
      shorthand: 'Bucket_Name',
    },
    value: null,
    type: constants.DATA_CONFIG_TYPE_TEXT,
  },
  {
    key: {
      icon: 'icon-lock',
      name: 'Access Key ID',
      id: '201',
      shorthand: 'Access_Key_ID',
    },
    value: null,
    type: constants.DATA_CONFIG_TYPE_PASSWORD,
  },
  {
    key: {
      icon: 'icon-lock',
      name: 'Secret Access Key',
      id: '202',
      shorthand: 'Secret_Access_Key',
    },
    value: null,
    type: constants.DATA_CONFIG_TYPE_PASSWORD,
  },
]);

export const getPropsForMongoDB = () => ([
  {
    key: {
      icon: 'icon-lock',
      name: 'URI',
      id: '300',
      shorthand: 'URI',
    },
    value: null,
    type: constants.DATA_CONFIG_TYPE_PASSWORD,
  },
]);

export const getPropsForBigQuery = () => ([
  {
    key: {
      icon: 'icon-lock',
      name: 'Account Name',
      id: '400',
      shorthand: 'Account_Name',
    },
    value: null,
    type: constants.DATA_CONFIG_TYPE_TEXT,
  },
  {
    key: {
      icon: 'icon-lock',
      name: 'JSON Key',
      id: '401',
      shorthand: 'JSON_Key',
    },
    value: null,
    type: constants.DATA_CONFIG_TYPE_PASSWORD,
  },
]);

export const getPropsForSnowflake = () => ([
  {
    key: {
      icon: 'icon-lock',
      name: 'Username',
      id: '500',
      shorthand: 'Username',
    },
    value: null,
    type: constants.DATA_CONFIG_TYPE_TEXT,
  },
  {
    key: {
      icon: 'icon-lock',
      name: 'Password',
      id: '501',
      shorthand: 'Password',
    },
    value: null,
    type: constants.DATA_CONFIG_TYPE_PASSWORD,
  },
  {
    key: {
      icon: 'icon-lock',
      name: 'Account Name',
      id: '502',
      shorthand: 'Account_Name',
    },
    value: null,
    type: constants.DATA_CONFIG_TYPE_TEXT,
  },
  {
    key: {
      icon: 'icon-lock',
      name: 'Role',
      id: '503',
      shorthand: 'Role',
    },
    value: null,
    type: constants.DATA_CONFIG_TYPE_TEXT,
  },
]);

export const getPropsForGCS = () => ([
  {
    key: {
      icon: 'icon-lock',
      name: 'Bucket Name',
      id: '600',
      shorthand: 'Bucket_Name',
    },
    value: null,
    type: constants.DATA_CONFIG_TYPE_TEXT,
  },
  {
    key: {
      icon: 'icon-lock',
      name: 'Account Name',
      id: '601',
      shorthand: 'Account_Name',
    },
    value: null,
    type: constants.DATA_CONFIG_TYPE_TEXT,
  },
  {
    key: {
      icon: 'icon-lock',
      name: 'JSON Key',
      id: '602',
      shorthand: 'JSON_Key',
    },
    value: null,
    type: constants.DATA_CONFIG_TYPE_PASSWORD,
  },
]);

export const getPropsForRedis = () => ([
  {
    key: {
      icon: 'icon-lock',
      name: 'Host',
      id: '700',
      shorthand: 'Host',
    },
    value: null,
    type: constants.DATA_CONFIG_TYPE_PASSWORD,
  },
]);

export const getPropsForDynamoDB = () => ([
  {
    key: {
      icon: 'icon-lock',
      name: 'Table Name',
      id: '800',
      shorthand: 'Table_Name',
    },
    value: null,
    type: constants.DATA_CONFIG_TYPE_TEXT,
  },
  {
    key: {
      icon: 'icon-lock',
      name: 'Region Name',
      id: '801',
      shorthand: 'Region_Name',
    },
    value: null,
    type: constants.DATA_CONFIG_TYPE_TEXT,
  },
  {
    key: {
      icon: 'icon-lock',
      name: 'Access Key ID',
      id: '802',
      shorthand: 'Access_Key_ID',
    },
    value: null,
    type: constants.DATA_CONFIG_TYPE_PASSWORD,
  },
  {
    key: {
      icon: 'icon-lock',
      name: 'Secret Access Key',
      id: '803',
      shorthand: 'Secret_Access_Key',
    },
    value: null,
    type: constants.DATA_CONFIG_TYPE_PASSWORD,
  },
]);

export const getPropsForFileUpload = () => ([
  {
    key: {
      icon: 'icon-lock',
      name: 'File Name',
      id: '900',
      shorthand: 'File_Name',
    },
    value: null,
    type: constants.DATA_CONFIG_TYPE_FILE_UPLOAD,
  },
]);

export const getConfigProps = (datasource) => {
  switch (datasource) {
    case constants.DATA_CONFIG_POSTGRES:
      return getPropsForPostgres();
    case constants.DATA_CONFIG_S3:
      return getPropsForS3();
    case constants.DATA_CONFIG_MONGODB:
      return getPropsForMongoDB();
    case constants.DATA_CONFIG_BIGQUERY:
      return getPropsForBigQuery();
    case constants.DATA_CONFIG_SNOWFLAKE:
      return getPropsForSnowflake();
    case constants.DATA_CONFIG_GCS:
      return getPropsForGCS();
    case constants.DATA_CONFIG_REDIS:
      return getPropsForRedis();
    case constants.DATA_CONFIG_DYNAMODB:
      return getPropsForDynamoDB();
    case constants.DATA_CONFIG_FILE_UPLOAD:
      return getPropsForFileUpload();
    default:
      return [];
  }
};

export const getCodeForPostgres = (id) => {
  const code = `import os
import ast
import psycopg2
import pandas as pd

def _query_postgres(query):
  """ A util for making a connection to postgres """
  try:
    info = ast.literal_eval(os.environ.get('DATA_${id.toUpperCase()}'))
    HOST = info.get('Host')
    PORT = info.get('Port')
    DBNAME = info.get('Database_Name')
    PASSWORD = info.get('Password')
    USERNAME = info.get('Username')
    
    conn = psycopg2.connect(
            host=HOST,
            port=PORT,
            database=DBNAME,
            user=USERNAME,
            password=PASSWORD)

    df = pd.io.sql.read_sql_query(query, conn)
    error = ''
  except Exception as e:
    df = None
    error = str(e)
  
  print({
    "error": error,
  })
  return df

df = _query_postgres(query)`;
  return code;
};

export const getCodeForPostgresWrapped = (id, query, outputDfName) => {
  const code = `import os
import ast
import psycopg2
import pandas as pd

def _query_postgres(query):
  """ A util for making a connection to postgres """
  try:
    info = ast.literal_eval(os.environ.get('DATA_${id.toUpperCase()}'))
    HOST = info.get('Host')
    PORT = info.get('Port')
    DBNAME = info.get('Database_Name')
    PASSWORD = info.get('Password')
    USERNAME = info.get('Username')
    
    conn = psycopg2.connect(
            host=HOST,
            port=PORT,
            database=DBNAME,
            user=USERNAME,
            password=PASSWORD)

    df = pd.io.sql.read_sql_query(query, conn)
    error = ''
  except Exception as e:
    df = None
    error = str(e)
  
  print({
    "error": error,
  })
  return df

${outputDfName} = _query_postgres("""${query}""")`;
  return code;
};

export const getCodeForS3 = (id) => {
  const code = `import os
import ast
import boto3

info = ast.literal_eval(os.environ.get('DATA_${id.toUpperCase()}'))
BUCKET_NAME = info.get('Bucket_Name')
ACCESS_KEY_ID = info.get('Access_Key_ID')
SECRET_ACCESS_KEY = info.get('Secret_Access_Key')

s3 = boto3.client(
    's3',
    aws_access_key_id=ACCESS_KEY_ID,
    aws_secret_access_key= SECRET_ACCESS_KEY)`;
  return code;
};

export const getCodeForMongoDB = (id) => {
  const code = `import os
import ast
from pymongo import MongoClient
import pandas as pd

def _connect_mongo(db_name):
  """ A util for making a connection to mongo """

  info = ast.literal_eval(os.environ.get('DATA_${id.toUpperCase()}', '{}'))
  URI = info.get('URI', '')

  # get mongo client from URI
  mongo_client = MongoClient(URI, serverSelectionTimeoutMS = 1000)

  # return db object from mongo client
  return mongo_client[db_name]

def read_mongo(db_name, collection, query={}):
  """ Read from Mongo and Store into DataFrame """

  db = _connect_mongo(db_name)

  # Make a query to the specific DB and Collection
  cursor = db[collection].find(query)

  # Expand the cursor and construct the DataFrame
  df =  pd.DataFrame(list(cursor))

  return df

df = read_mongo(db_name, collection, query)`;
  return code;
};

export const getCodeForMongoDBWrapped = (id, dbName, collection, query, outputDfName) => {
  const code = `import os
import ast
from pymongo import MongoClient
import pandas as pd

def _connect_mongo(db_name):
  """ A util for making a connection to mongo """
  try:
    info = ast.literal_eval(os.environ.get('DATA_${id.toUpperCase()}', '{}'))
    URI = info.get('URI', '')

    # get mongo client from URI
    mongo_client = MongoClient(URI, serverSelectionTimeoutMS = 1000)

    # return db object from mongo client
    db = mongo_client[db_name]
    error = ''
  except Exception as e:
    db = None
    error = str(e)

  return db, error


def _read_mongo(db_name, collection, query={}):
  """ Read from Mongo and Store into DataFrame """
  try:
    db, error = _connect_mongo(db_name)

    # Make a query to the specific DB and Collection
    cursor = db[collection].find(query)

    # Expand the cursor and construct the DataFrame
    df = pd.DataFrame(list(cursor))
    error = ''
  except Exception as e:
    df = None
    error = str(e)

  print({
    "error": error
  })
  return df

${outputDfName} = _read_mongo('${dbName}', '${collection}', ${query})`;
  return code;
};

export const getCodeForMongoDBCollections = (id, dbName) => {
  const code = `import os
import ast
from pymongo import MongoClient

def _connect_mongo(db_name):
  """ A util for making a connection to mongo """
  try:
    info = ast.literal_eval(os.environ.get('DATA_${id.toUpperCase()}', '{}'))
    URI = info.get('URI', '')

    # get mongo client from URI
    mongo_client = MongoClient(URI, serverSelectionTimeoutMS = 1000)

    # return db object from mongo client
    db = mongo_client[db_name]
  except Exception as e:
    db = None

  return db


def _get_mongo_collections(db_name):
  """Get collections"""
  try:
    db = _connect_mongo(db_name)
    collections = db.list_collection_names()
    error = ''
  except Exception as e:
    collections = []
    error = str(e)
  
  return {
    "collections": collections,
    "error": error,
  }


print(_get_mongo_collections('${dbName}'))`;
  return code;
};

export const getCodeForMongoDBListDBName = (id) => {
  const code = `import os
import ast
from pymongo import MongoClient

def _connect_mongo_dbname():
  """ A util for making a connection to mongo """
  try:
    info = ast.literal_eval(os.environ.get('DATA_${id.toUpperCase()}', '{}'))
    URI = info.get('URI', '')
    # get mongo client from URI
    mongo_client = MongoClient(URI, serverSelectionTimeoutMS = 1000)
    db = mongo_client.get_default_database()
    default_db = db.name
    db_list = mongo_client.list_database_names()
    error = ''
  except Exception as e:
    default_db = ''
    db_list = []
    error = str(e)

  return {
    "db_list": db_list,
    "default_db": default_db,
    "error": error,
  }

print(_connect_mongo_dbname())`;
  return code;
};

export const getCodeForBigQuery = (id) => {
  const code = `import os, json
import ast
from google.cloud import bigquery

info = ast.literal_eval(os.environ.get('DATA_${id.toUpperCase()}'))
SERVICE_ACCOUNT_NAME = info.get('Account_Name')
SERVICE_ACCOUNT_JSON_KEY = info.get('JSON_Key')

with open("/home/dolphyn/.config/config.json", "w") as f:
    json.dump(json.loads(SERVICE_ACCOUNT_JSON_KEY), f)

os.environ['GOOGLE_APPLICATION_CREDENTIALS'] = "/home/dolphyn/.config/config.json"
bqclient = bigquery.Client()`;
  return code;
};

export const getCodeForSnowflake = (id) => {
  const code = `import os
import ast
import snowflake.connector
import pandas as pd

def _query_snowflake(query):
  """A util for querying snowflake"""
  try:

    info = ast.literal_eval(os.environ.get('DATA_${id.toUpperCase()}'))
    USER = info.get('Username')
    PASSWORD = info.get('Password')
    ACCOUNT = info.get('Account_Name')
    ROLE = info.get('Role')

    ctx = snowflake.connector.connect(
      user=USER,
      password=PASSWORD,
      account=ACCOUNT,
      role=ROLE,
      protocol='https')

    # Create a cursor object.
    cur = ctx.cursor()

    # Execute a statement that will generate a result set.
    cur.execute(query)

    # Fetch the result set from the cursor and deliver it as the Pandas DataFrame.
    df = cur.fetch_pandas_all()
    error = ''
  except Exception as e:
    df = None
    error = str(e)
  
  print({
    "error": error,
  })
  return df

df = _query_snowflake(query)`;
  return code;
};

export const getCodeForBigQueryWrapped = (id, query, outputDfName) => {
  const code = `import os, json
import ast
from google.cloud import bigquery

def _query_bigquery(query):
  """A util for querying bigquery"""
  try:

    info = ast.literal_eval(os.environ.get('DATA_${id.toUpperCase()}'))
    SERVICE_ACCOUNT_NAME = info.get('Account_Name')
    SERVICE_ACCOUNT_JSON_KEY = info.get('JSON_Key')

    with open("/home/dolphyn/.config/config.json", "w") as f:
        json.dump(json.loads(SERVICE_ACCOUNT_JSON_KEY), f)

    os.environ['GOOGLE_APPLICATION_CREDENTIALS'] = "/home/dolphyn/.config/config.json"
    bqclient = bigquery.Client()
    query_job = client.query(query)  # Make an API request.

    # Fetch the result set from the cursor and deliver it as the Pandas DataFrame.
    df = query_job.result().to_dataframe()
    error = ''
  except Exception as e:
    df = None
    error = str(e)

  print({
    "error": error,
  })
  return df

${outputDfName} = _query_bigquery("""${query}""")`;
  return code;
};

export const getCodeForBigQuerySchema = (id, query, outputDfName) => {
  const code = `import os, json
import ast
from google.cloud import bigquery

def _query_bigquery(query):
  """A util for querying bigquery"""
  try:

    info = ast.literal_eval(os.environ.get('DATA_${id.toUpperCase()}'))
    SERVICE_ACCOUNT_NAME = info.get('Account_Name')
    SERVICE_ACCOUNT_JSON_KEY = info.get('JSON_Key')

    with open("/home/dolphyn/.config/config.json", "w") as f:
        json.dump(json.loads(SERVICE_ACCOUNT_JSON_KEY), f)

    os.environ['GOOGLE_APPLICATION_CREDENTIALS'] = "/home/dolphyn/.config/config.json"
    bqclient = bigquery.Client()
    query_job = client.query(query)  # Make an API request.

    # Fetch the result set from the cursor and deliver it as the Pandas DataFrame.
    df = query_job.result().to_dataframe()
    error = ''
  except Exception as e:
    df = None
    error = str(e)

  print({
    "error": error,
  })
  return df

${outputDfName} = _query_bigquery("""${query}""")`;
  return code;
};

export const getCodeForSnowflakeWrapped = (id, query, outputDfName) => {
  const code = `import os
import ast
import snowflake.connector
import pandas as pd

def _query_snowflake(query):
  """A util for querying snowflake"""
  try:

    info = ast.literal_eval(os.environ.get('DATA_${id.toUpperCase()}'))
    USER = info.get('Username')
    PASSWORD = info.get('Password')
    ACCOUNT = info.get('Account_Name')
    ROLE = info.get('Role')

    ctx = snowflake.connector.connect(
      user=USER,
      password=PASSWORD,
      account=ACCOUNT,
      role=ROLE,
      protocol='https')

    # Create a cursor object.
    cur = ctx.cursor()

    # Execute a statement that will generate a result set.
    cur.execute(query)

    # Fetch the result set from the cursor and deliver it as the Pandas DataFrame.
    df = cur.fetch_pandas_all()
    error = ''
  except Exception as e:
    df = None
    error = str(e)
  
  print({
    "error": error,
  })
  return df

${outputDfName} = _query_snowflake("""${query}""")`;

  return code;
};

export const getCodeForSnowflakeSchema = (id, query) => {
  const code = `import os
import ast
import snowflake.connector
import pandas as pd

def _query_snowflake(query):
  """A util for querying snowflake"""
  info = ast.literal_eval(os.environ.get('DATA_${id.toUpperCase()}'))
  try:

    info = ast.literal_eval(os.environ.get('DATA_${id.toUpperCase()}'))
    USER = info.get('username')
    PASSWORD = info.get('password')
    ACCOUNT = info.get('account')
    ROLE = info.get('Role')

    ctx = snowflake.connector.connect(
      user=USER,
      password=PASSWORD,
      account=ACCOUNT,
      role=ROLE,
      protocol='https')

    # Create a cursor object.
    cur = ctx.cursor()

    # Execute a statement that will generate a result set.
    cur.execute(query)

    # Fetch the result set from the cursor and deliver it as the Pandas DataFrame.
    original_results = cur.fetchall()
    results = []
    for row in original_results:
      results.append(row[0])
    error = ''
  except Exception as e:
    results = []
    error = str(e)
  
  return {
    "results": results,
    "error": error,
  }

print(_query_snowflake("""${query}"""))`;
  return code;
};

export const getCodeForDataframeWrapped = (id, query, outputDfName) => {
  const code = `import duckdb
import pandas as pd

def _query_dataframe(query):
  """A util for querying snowflake"""
  try:
    # use duckdb to query df
    df = duckdb.query(query).df()
    error = ''
  except Exception as e:
    df = None
    error = str(e)
  
  print({
    "error": error,
  })
  return df

${outputDfName} = _query_dataframe("""${query}""")`;

  return code;
};

export const getCodeForGCS = (id) => {
  const code = `import os, json
import ast
from google.cloud import storage

info = ast.literal_eval(os.environ.get('DATA_${id.toUpperCase()}'))
BUCKET_NAME = info.get('Bucket_Name')
SERVICE_ACCOUNT_NAME = info.get('Account_Name')
SERVICE_ACCOUNT_JSON_KEY = info.get('JSON_Key')

with open("/home/dolphyn/.config/config.json", "w") as f:
    json.dump(json.loads(SERVICE_ACCOUNT_JSON_KEY), f)

os.environ['GOOGLE_APPLICATION_CREDENTIALS'] = "/home/dolphyn/.config/config.json"
storage_client = storage.Client()`;
  return code;
};

export const getCodeForRedis = (id) => {
  const code = `import os
import ast
import redis

info = ast.literal_eval(os.environ.get('DATA_${id.toUpperCase()}'))
HOST = info.get('Host')

redis_client = redis.Redis(host=HOST)`;
  return code;
};

export const getCodeForDynamoDB = (id) => {
  const code = `import os
import ast
import boto3

info = ast.literal_eval(os.environ.get('DATA_${id.toUpperCase()}'))
TABLE_NAME = info.get('Table_Name')
REGION_NAME = info.get('Region_Name')
ACCESS_KEY_ID = info.get('Access_Key_ID')
SECRET_ACCESS_KEY = ifno.get('Secret_Access_Key')

dynamodb = boto3.resource('dynamodb', 
    region_name=REGION_NAME,
    aws_access_key_id=ACCESS_KEY_ID,
    aws_secret_access_key= SECRET_ACCESS_KEY)`;
  return code;
};

export const getCodeForFileUpload = () => {
  const code = '';
  return code;
};

export const getCodeForDataPage = (datasource, id) => {
  switch (datasource) {
    case constants.DATA_CONFIG_POSTGRES:
      return getCodeForPostgres(id);
    case constants.DATA_CONFIG_S3:
      return getCodeForS3(id);
    case constants.DATA_CONFIG_MONGODB:
      return getCodeForMongoDB(id);
    case constants.DATA_CONFIG_BIGQUERY:
      return getCodeForBigQuery(id);
    case constants.DATA_CONFIG_SNOWFLAKE:
      return getCodeForSnowflake(id);
    case constants.DATA_CONFIG_GCS:
      return getCodeForGCS(id);
    case constants.DATA_CONFIG_REDIS:
      return getCodeForRedis(id);
    case constants.DATA_CONFIG_DYNAMODB:
      return getCodeForDynamoDB(id);
    case constants.DATA_CONFIG_FILE_UPLOAD:
      return getCodeForFileUpload();
    default:
      return '';
  }
};

// wrapped means also use the extra info like db name, df name etc
// wrapped is used for postgres, snowflake, mongodb as of Jan 17, 2022 - it may expand in future as we add more embeds
export const getCodeForDataPageWrapped = (datasource, id, ...args) => {
  switch (datasource) {
    case constants.DATA_CONFIG_POSTGRES:
      return getCodeForPostgresWrapped(id, ...args);
    case constants.DATA_CONFIG_S3:
      return getCodeForS3(id);
    case constants.DATA_CONFIG_MONGODB:
      return getCodeForMongoDBWrapped(id, ...args);
    case constants.DATA_CONFIG_BIGQUERY:
      return getCodeForBigQuery(id);
    case constants.DATA_CONFIG_SNOWFLAKE:
      return getCodeForSnowflakeWrapped(id, ...args);
    case constants.DATA_CONFIG_DATAFRAME:
      return getCodeForDataframeWrapped(id, ...args);
    case constants.DATA_CONFIG_GCS:
      return getCodeForGCS(id);
    case constants.DATA_CONFIG_REDIS:
      return getCodeForRedis(id);
    case constants.DATA_CONFIG_DYNAMODB:
      return getCodeForDynamoDB(id);
    case constants.DATA_CONFIG_FILE_UPLOAD:
      return getCodeForFileUpload();
    default:
      return '';
  }
};

export const snowflakeUtils = {
  getDatabase: (configRows) => {
    const id = 'dbName';
    const idx = configRows.map((row) => row.id).indexOf(id);
    if (idx === -1) return null;
    return configRows[idx]?.value;
  },
  getAllTables: (database) => {
    // const query = `SELECT * FROM ${database}.INFORMATION_SCHEMA.TABLES`;
    // const query = `SELECT TABLE_SCHEMA, TABLE_NAME, TABLE_OWNER, TABLE_TYPE, ROW_COUNT, BYTES FROM ${database}.INFORMATION_SCHEMA.TABLES WHERE TABLE_TYPE = 'BASE TABLE';`;
    const query = `SELECT TABLE_NAME, ROW_COUNT FROM ${database}.INFORMATION_SCHEMA.TABLES WHERE TABLE_TYPE = 'BASE TABLE';`;
    return query;
  },
  getAllColumns: (database, table) => {
    // const query = `SELECT COLUMN_NAME, DATA_TYPE FROM ${database}.INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = '${table}' ORDER BY ORDINAL_POSITION;`;
    const query = `SELECT COLUMN_NAME, DATA_TYPE FROM ${database}.INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = '${table}' ORDER BY ORDINAL_POSITION;`;
    return query;
  },
};

export const bigQueryUtils = {
  getDataset: (configRows) => {
    const id = 'dataset';
    const idx = configRows.map((row) => row.id).indexOf(id);
    if (idx === -1) return null;
    return configRows[idx]?.value;
  },
  getProject: (configRows) => {
    const id = 'project';
    const idx = configRows.map((row) => row.id).indexOf(id);
    if (idx === -1) return null;
    return configRows[idx]?.value;
  },
  getDatabase: (project, dataset) => `${project}.${dataset}`,
  getAllTables: (database) => {
    // const query = `SELECT * FROM ${database}.INFORMATION_SCHEMA.TABLES`;
    // const query = `SELECT TABLE_SCHEMA, TABLE_NAME, TABLE_OWNER, TABLE_TYPE, ROW_COUNT, BYTES FROM ${database}.INFORMATION_SCHEMA.TABLES WHERE TABLE_TYPE = 'BASE TABLE';`;
    const query = `SELECT table_name, 1 FROM ${database}.INFORMATION_SCHEMA.TABLES WHERE table_type = 'BASE TABLE';`;
    return query;
  },
  getAllColumns: (database, table) => {
    // const query = `SELECT COLUMN_NAME, DATA_TYPE FROM ${database}.INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = '${table}' ORDER BY ORDINAL_POSITION;`;
    const query = `SELECT COLUMN_NAME, DATA_TYPE FROM ${database}.INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = '${table}' ORDER BY ORDINAL_POSITION;`;
    return query;
  },
};

export const utils = {
  snowflake: snowflakeUtils,
  bigQuery: bigQueryUtils,
};
