/* eslint-disable no-unused-vars */
/* eslint-disable max-len */

const oneHotEncodingFullCode = `from sklearn.preprocessing import OneHotEncoder
def one_hot_encoding(df, columns):
\tenc = OneHotEncoder(handle_unknown='ignore')
\tdf_new = enc.fit_transform(df[columns])
\tdf_new = pd.DataFrame.sparse.from_spmatrix(df_new)
\tdf_new.columns = enc.get_feature_names(columns)
\tdf = df.drop(columns, axis = 1)
\tdf = df.join(df_new)
\treturn df

df_new = one_hot_encoding(df, columns)`;

const oneHotEncodingCodeWBookmarks = `from sklearn.preprocessing import OneHotEncoder
def one_hot_encoding(df, columns):
\tenc = OneHotEncoder(handle_unknown='ignore')
\tdf_new = enc.fit_transform(df[columns])
\tdf_new = pd.DataFrame.sparse.from_spmatrix(df_new)
\tdf_new.columns = enc.get_feature_names(columns)
\tdf = df.drop(columns, axis = 1)
\tdf = df.join(df_new)
\treturn df

df_new = one_hot_encoding(df, columns)`;

const oneHotEncodingBookmarks = [];

const minMaxScalerFullCode = `from sklearn.preprocessing import MinMaxScaler
def min_max_scaler(df, columns):
\t# transform features by scaling each feature to range (0, 1)
\tscaler = MinMaxScaler()
\tdf[columns] = scaler.fit_transform(df[columns])
\treturn df

df = min_max_scaler(df, columns)`;

const minMaxScalerFullCodeWBookmarks = `from sklearn.preprocessing import MinMaxScaler
def min_max_scaler(df, columns):
\t# transform features by scaling each feature to range (0, 1)
\tscaler = MinMaxScaler()
\tdf[columns] = scaler.fit_transform(df[columns])
\treturn df

 = min_max_scaler(, )`;

const minMaxScalerBookmarks = [
  {
    text: 'df',
    location: {
      line: 7,
      ch: 0,
    },
    info: 'dataframe to use',
    type: 'DataFrame',
  },
  {
    text: 'df',
    location: {
      line: 7,
      ch: 18,
    },
    info: 'dataframe to use',
    type: 'DataFrame',
  },
  {
    text: 'columns',
    location: {
      line: 7,
      ch: 20,
    },
    info: 'column names to be transformed.',
    type: 'List',
  },
];

const standardizeFullCode = `from sklearn.preprocessing import StandardScaler
def standard_scaler(df, columns):
\t# standardize features by removing the mean and scaling to unit variance
\tscaler = StandardScaler()
\tdf[columns] = scaler.fit_transform(df[columns])
\treturn df

df = standard_scaler(df, columns)`;

const standardizeFullCodeWBookmarks = `from sklearn.preprocessing import StandardScaler
def standard_scaler(df, columns):
\t# standardize features by removing the mean and scaling to unit variance
\tscaler = StandardScaler()
\tdf[columns] = scaler.fit_transform(df[columns])
\treturn df

 = standard_scaler(, )`;

const standardizeBookmarks = [
  {
    text: 'df',
    location: {
      line: 7,
      ch: 0,
    },
    info: 'dataframe to use',
    type: 'DataFrame',
  },
  {
    text: 'df',
    location: {
      line: 7,
      ch: 19,
    },
    info: 'dataframe to use',
    type: 'DataFrame',
  },
  {
    text: 'columns',
    location: {
      line: 7,
      ch: 21,
    },
    info: 'column names to be transformed.',
    type: 'List',
  },
];

const normalizeFullCode = `from sklearn.preprocessing import Normalizer
def normalizer(df, columns):
\t# scale samples to unit norm
\tscaler = Normalizer(norm='l2')
\tdf[columns] = scaler.fit_transform(df[columns])
\treturn df

df = normalizer(df, columns)`;

const normalizeFullCodeWBookmarks = `from sklearn.preprocessing import Normalizer
def normalizer(df, columns):
\t# scale samples to unit norm
\tscaler = Normalizer(norm='l2')
\tdf[columns] = scaler.fit_transform(df[columns])
\treturn df

 = normalizer(, )`;

const normalizeBookmarks = [
  {
    text: 'df',
    location: {
      line: 7,
      ch: 0,
    },
    info: 'dataframe to use',
    type: 'DataFrame',
  },
  {
    text: 'df',
    location: {
      line: 7,
      ch: 14,
    },
    info: 'dataframe to use',
    type: 'DataFrame',
  },
  {
    text: 'columns',
    location: {
      line: 7,
      ch: 16,
    },
    info: 'column names to be transformed.',
    type: 'List',
  },
];

const imputeFullCode = `from sklearn.preprocessing import SimpleImputer
def simple_imputer(df, columns):
\t# replace missing values in the data
\tscaler = SimpleImputer(strategy='median')
\tdf[columns] = scaler.fit_transform(df[columns])
\treturn df

df = simple_imputer(df, columns)`;

const imputeFullCodeWBookmarks = `from sklearn.preprocessing import SimpleImputer
def simple_imputer(df, columns):
\t# replace missing values in the data
\tscaler = SimpleImputer(strategy='median')
\tdf[columns] = scaler.fit_transform(df[columns])
\treturn df

 = simple_imputer(, )`;

const imputeBookmarks = [
  {
    text: 'df',
    location: {
      line: 7,
      ch: 0,
    },
    info: 'dataframe to use',
    type: 'DataFrame',
  },
  {
    text: 'df',
    location: {
      line: 7,
      ch: 18,
    },
    info: 'dataframe to use',
    type: 'DataFrame',
  },
  {
    text: 'columns',
    location: {
      line: 7,
      ch: 20,
    },
    info: 'column names to be transformed.',
    type: 'List',
  },
];

const trainTestSplitFullCode = `from sklearn.model_selection import train_test_split

def get_data_split(x, y, test_size = 0.2, random_state = 42):
\t# split arrays or matrices into random train and test subsets
\tx_train, x_test, y_train, y_test = train_test_split(x, y, test_size=test_size, random_state=random_state)
\treturn x_train, x_test, y_train, y_test

x_train, x_test, y_train, y_test = get_data_split(x, y)`;

const trainTestSplitFullCodeWBookmarks = `from sklearn.model_selection import train_test_split

def get_data_split(x, y, test_size = 0.2, random_state = 42):
\t# split arrays or matrices into random train and test subsets
\tx_train, x_test, y_train, y_test = train_test_split(x, y, test_size=test_size, random_state=random_state)
\treturn x_train, x_test, y_train, y_test

x_train, x_test, y_train, y_test = get_data_split(, )`;

const trainTestSplitBookmarks = [
  {
    text: 'x',
    location: {
      line: 7,
      ch: 50,
    },
    info: 'input data',
    type: 'List of lists',
  },
  {
    text: 'y',
    location: {
      line: 7,
      ch: 52,
    },
    info: 'predicted data',
    type: 'List',
  },
];

const inputOutputSplitFullCode = `def get_x_and_y(df, column_name):
\t# split df into x and y based on column name
\tx = df.drop(column_name, axis = 1)
\ty = df[column_name]
\treturn x, y

x, y = get_x_and_y(df, column_name)`;

const inputOutputSplitFullCodeWBookmarks = `def get_x_and_y(df, column_name):
\t# split df into x and y based on column name
\tx = df.drop(column_name, axis = 1)
\ty = df[column_name]
\treturn x, y

x, y = get_x_and_y(, )`;

const inputOutputSplitBookmarks = [
  {
    text: 'df',
    location: {
      line: 6,
      ch: 19,
    },
    info: 'dataframe to split',
    type: 'DataFrame',
  },
  {
    text: 'column_name',
    location: {
      line: 6,
      ch: 21,
    },
    info: 'name of column on which to split',
    type: 'String',
  },
];

const sgdClassifierFullCode = `from sklearn.linear_model import SGDClassifier
def sgd_classifier(x, y, loss = 'squared_hinge', penalty = 'l2', num = 1000):
\t# good for predicting a category with more than 100K rows of training data
\t# returns the model object
\tclf = SGDClassifier(loss = loss, penalty = penalty, max_iter = num)
\tclf.fit(x, y)
\treturn clf

clf = sgd_classifier(x, y)`;

const sgdClassifierFullCodeWBookmarks = `from sklearn.linear_model import SGDClassifier
def sgd_classifier(x, y, loss = 'squared_hinge', penalty = 'l2', num = 1000):
\t# good for predicting a category with more than 100K rows of training data
\t# returns the model object
\tclf = SGDClassifier(loss = loss, penalty = penalty, max_iter = num)
\tclf.fit(x, y)
\treturn clf

clf = sgd_classifier(, )`;

const sgdClassifierBookmarks = [
  {
    text: 'x',
    location: {
      line: 8,
      ch: 21,
    },
    info: 'input for model',
    type: 'List of lists',
  },
  {
    text: 'y',
    location: {
      line: 8,
      ch: 23,
    },
    info: 'predicted variable for model',
    type: 'List',
  },
  // {
  //   text: 'loss_function',
  //   location: {
  //     line: 4,
  //     ch: 25,
  //   },
  //   info: 'The loss function to be used. Defaults to ‘hinge’, which gives a linear SVM. The possible options are ‘hinge’, ‘log’, ‘modified_huber’, ‘squared_hinge’, ‘perceptron’, or a regression loss: ‘squared_loss’, ‘huber’, ‘epsilon_insensitive’, or ‘squared_epsilon_insensitive’',
  //   type: 'String',
  // },
  // {
  //   text: 'penalty_name',
  //   location: {
  //     line: 4,
  //     ch: 35,
  //   },
  //   info: 'The penalty (aka regularization term) to be used. Defaults to ‘l2’ which is the standard regularizer for linear SVM models. ‘l1’ and ‘elasticnet’ might bring sparsity to the model (feature selection) not achievable with ‘l2’.',
  //   type: 'String',
  // },
  // {
  //   text: 'num',
  //   location: {
  //     line: 4,
  //     ch: 46,
  //   },
  //   info: 'The maximum number of passes over the training data (aka epochs).',
  //   type: 'Integer',
  // },
];

const rbfSamplerFullCode = `from sklearn.kernel_approximation import RBFSampler
from sklearn.linear_model import SGDClassifier
def kernel_approximation(x, y, loss = 'squared_hinge', penalty = 'l2', num = 1000):
\t# good for predicting a category with more than 100K rows of training data
\t# returns the model object
\trbf_feature = RBFSampler(gamma=1, random_state=1)
\tx_features = rbf_feature.fit_transform(x)
\tclf = SGDClassifier(loss = loss, penalty = penalty, max_iter = num)
\tclf.fit(x, y)
\treturn clf

clf = kernel_approximation(x, y)`;

const rbfSamplerFullCodeWBookmarks = `from sklearn.kernel_approximation import RBFSampler
from sklearn.linear_model import SGDClassifier
def kernel_approximation(x, y, loss = 'squared_hinge', penalty = 'l2', num = 1000):
\t# good for predicting a category with more than 100K rows of training data
\t# returns the model object
\trbf_feature = RBFSampler(gamma=1, random_state=1)
\tx_features = rbf_feature.fit_transform(x)
\tclf = SGDClassifier(loss = loss, penalty = penalty, max_iter = num)
\tclf.fit(x, y)
\treturn clf

clf = kernel_approximation(, )`;

const rbfSamplerBookmarks = [
  {
    text: 'x',
    location: {
      line: 11,
      ch: 27,
    },
    info: 'input for model',
    type: 'List of lists',
  },
  {
    text: 'y',
    location: {
      line: 11,
      ch: 29,
    },
    info: 'predicted variable for model',
    type: 'List',
  },
  // {
  //   text: 'loss_function',
  //   location: {
  //     line: 9,
  //     ch: 25,
  //   },
  //   info: 'The loss function to be used. Defaults to ‘hinge’, which gives a linear SVM. The possible options are ‘hinge’, ‘log’, ‘modified_huber’, ‘squared_hinge’, ‘perceptron’, or a regression loss: ‘squared_loss’, ‘huber’, ‘epsilon_insensitive’, or ‘squared_epsilon_insensitive’',
  //   type: 'String',
  // },
  // {
  //   text: 'penalty_name',
  //   location: {
  //     line: 9,
  //     ch: 35,
  //   },
  //   info: 'The penalty (aka regularization term) to be used. Defaults to ‘l2’ which is the standard regularizer for linear SVM models. ‘l1’ and ‘elasticnet’ might bring sparsity to the model (feature selection) not achievable with ‘l2’.',
  //   type: 'String',
  // },
  // {
  //   text: 'num',
  //   location: {
  //     line: 9,
  //     ch: 46,
  //   },
  //   info: 'The maximum number of passes over the training data (aka epochs).',
  //   type: 'Integer',
  // },
];

const linearSVCClassifierFullCode = `from sklearn import svm
def linear_svc(x, y, loss = 'squared_hinge', penalty = 'l2', num = 1000):
\t# good for predicting a category with less than 100K rows of training data
\t# returns the model object
\tclf = svm.LinearSVC(loss=loss, penalty=penalty, max_iter=num)
\tclf.fit(x, y)
\treturn clf

clf = linear_svc(x_train, y_train)`;

const linearSVCClassifierFullCodeWBookmarks = `from sklearn import svm
def linear_svc(x, y, loss = 'squared_hinge', penalty = 'l2', num = 1000):
\t# good for predicting a category with less than 100K rows of training data
\t# returns the model object
\tclf = svm.LinearSVC(loss=loss, penalty=penalty, max_iter=num)
\tclf.fit(x, y)
\treturn clf

clf = linear_svc(, )`;

const linearSVCClassifierBookmarks = [
  {
    text: 'x',
    location: {
      line: 8,
      ch: 17,
    },
    info: 'input for model',
    type: 'List of lists',
  },
  {
    text: 'y',
    location: {
      line: 8,
      ch: 19,
    },
    info: 'predicted variable for model',
    type: 'List',
  },
  // {
  //   text: 'loss_function',
  //   location: {
  //     line: 4,
  //     ch: 25,
  //   },
  //   info: '‘hinge’ is the standard SVM loss (used e.g. by the SVC class) while ‘squared_hinge’ is the square of the hinge loss. The combination of penalty=\'l1\' and loss=\'hinge\' is not supported.',
  //   type: 'String',
  // },
  // {
  //   text: 'penalty_name',
  //   location: {
  //     line: 4,
  //     ch: 35,
  //   },
  //   info: 'Specifies the norm used in the penalization. The ‘l2’ penalty is the standard used in SVC. The ‘l1’ leads to coef_ vectors that are sparse.',
  //   type: 'String',
  // },
  // {
  //   text: 'num',
  //   location: {
  //     line: 4,
  //     ch: 46,
  //   },
  //   info: 'The maximum number of iterations to be run.',
  //   type: 'Integer',
  // },
];

const logisticRegressionClassifierFullCode = `from sklearn.linear_model import LogisticRegression
def logistic_regression(x, y, penalty = 'l2', num = 100):
\t# good for predicting a category with less than 100K rows of training data
\t# returns the model object
\tclf = LogisticRegression(penalty=penalty, max_iter=num)
\tclf.fit(x, y)
\treturn clf

clf = logistic_regression(x_train, y_train)`;

const logisticRegressionClassifierFullCodeWBookmarks = `from sklearn.linear_model import LogisticRegression
def logistic_regression(x, y, penalty = 'l2', num = 100):
\t# good for predicting a category with less than 100K rows of training data
\t# returns the model object
\tclf = LogisticRegression(penalty=penalty, max_iter=num)
\tclf.fit(x, y)
\treturn clf

clf = logistic_regression(, )`;

const logisticRegressionClassifierBookmarks = [
  {
    text: 'x',
    location: {
      line: 8,
      ch: 26,
    },
    info: 'input for model',
    type: 'List of lists',
  },
  {
    text: 'y',
    location: {
      line: 8,
      ch: 28,
    },
    info: 'predicted variable for model',
    type: 'List',
  },
  // {
  //   text: 'loss_function',
  //   location: {
  //     line: 4,
  //     ch: 25,
  //   },
  //   info: '‘hinge’ is the standard SVM loss (used e.g. by the SVC class) while ‘squared_hinge’ is the square of the hinge loss. The combination of penalty=\'l1\' and loss=\'hinge\' is not supported.',
  //   type: 'String',
  // },
  // {
  //   text: 'penalty_name',
  //   location: {
  //     line: 4,
  //     ch: 35,
  //   },
  //   info: 'Specifies the norm used in the penalization. The ‘l2’ penalty is the standard used in SVC. The ‘l1’ leads to coef_ vectors that are sparse.',
  //   type: 'String',
  // },
  // {
  //   text: 'num',
  //   location: {
  //     line: 4,
  //     ch: 46,
  //   },
  //   info: 'The maximum number of iterations to be run.',
  //   type: 'Integer',
  // },
];

const naiveBayesClassifierFullCode = `from sklearn.naive_bayes import GaussianNB
def naive_bayes(x, y):
\t# good for classifying on text data with less than 100K rows
\t# returns the model object
\tclf = GaussianNB()
\tclf.fit(x, y)
\treturn clf

clf = naive_bayes(x, y)`;

const naiveBayesClassifierFullCodeWBookmarks = `from sklearn.naive_bayes import GaussianNB
def naive_bayes(x, y):
\t# good for classifying on text data with less than 100K rows
\t# returns the model object
\tclf = GaussianNB()
\tclf.fit(x, y)
\treturn clf

clf = naive_bayes(, )`;

const naiveBayesClassifierBookmarks = [
  {
    text: 'x',
    location: {
      line: 8,
      ch: 18,
    },
    info: 'input for model',
    type: 'List of lists',
  },
  {
    text: 'y',
    location: {
      line: 8,
      ch: 20,
    },
    info: 'predicted variable for model',
    type: 'List',
  },
];

const knnClassifierFullCode = `from sklearn import neighbors
def knn_classifier(x, y, num = 5, weights = 'uniform'):
\t# good for classifying less than 100K rows when linear SVC does not work well
\t# returns the model object
\tclf = neighbors.KNeighborsClassifier(n_neighbors=num, weights=weights)
\tclf.fit(x, y)
\treturn clf

clf = knn_classifier(x, y)`;

const knnClassifierFullCodeWBookmarks = `from sklearn import neighbors
def knn_classifier(x, y, num = 5, weights = 'uniform'):
\t# good for classifying less than 100K rows when linear SVC does not work well
\t# returns the model object
\tclf = neighbors.KNeighborsClassifier(n_neighbors=num, weights=weights)
\tclf.fit(x, y)
\treturn clf

clf = knn_classifier(, )`;

const knnClassifierBookmarks = [
  {
    text: 'x',
    location: {
      line: 8,
      ch: 21,
    },
    info: 'input for model',
    type: 'List of lists',
  },
  {
    text: 'y',
    location: {
      line: 8,
      ch: 23,
    },
    info: 'predicted variable for model',
    type: 'List',
  },
  // {
  //   text: 'num',
  //   location: {
  //     line: 4,
  //     ch: 49,
  //   },
  //   info: 'Number of neighbors to use by default for kneighbors queries.',
  //   type: 'Integer',
  // },
  // {
  //   text: 'weight_function',
  //   location: {
  //     line: 4,
  //     ch: 59,
  //   },
  //   info: `weight function used in prediction. Possible values:
  //   ‘uniform’ : uniform weights. All points in each neighborhood are weighted equally.

  //   ‘distance’ : weight points by the inverse of their distance. in this case, closer neighbors of a query point will have a greater influence than neighbors which are further away.

  //   [callable] : a user-defined function which accepts an array of distances, and returns an array of the same shape containing the weights.`,
  //   type: 'String',
  // },
];

const randomForestClassifierFullCode = `from sklearn.ensemble import RandomForestClassifier
def random_forest_classifier(x, y, num = 100, depth = None):
\t# good for classifying less than 100K rows and many important features
\t# returns the model object
\tclf = RandomForestClassifier(n_estimators=num, max_depth=depth)
\tclf.fit(x, y)
\treturn clf

clf = random_forest_classifier(x, y)`;

const randomForestClassifierFullCodeWBookmarks = `from sklearn.ensemble import RandomForestClassifier
def random_forest_classifier(x, y, num = 100, depth = None):
\t# good for classifying less than 100K rows and many important features
\t# returns the model object
\tclf = RandomForestClassifier(n_estimators=num, max_depth=depth)
\tclf.fit(x, y)
\treturn clf

clf = random_forest_classifier(, )`;

const randomForestClassifierBookmarks = [
  {
    text: 'x',
    location: {
      line: 8,
      ch: 31,
    },
    info: 'input for model',
    type: 'List of lists',
  },
  {
    text: 'y',
    location: {
      line: 8,
      ch: 33,
    },
    info: 'predicted variable for model',
    type: 'List',
  },
  // {
  //   text: 'num',
  //   location: {
  //     line: 4,
  //     ch: 42,
  //   },
  //   info: 'The number of trees in the forest.',
  //   type: 'Integer',
  // },
  // {
  //   text: 'depth',
  //   location: {
  //     line: 4,
  //     ch: 54,
  //   },
  //   info: 'The maximum depth of the tree. If None, then nodes are expanded until all leaves are pure or until all leaves contain less than min_samples_split samples.',
  //   type: 'Integer',
  // },
];

const gbmClassifierFullCode = `from sklearn.ensemble import GradientBoostingClassifier
def gbm_classifier(x, y, loss = 'deviance', lr = 0.1, num = 100,  depth = 3):
\t# good for classifying less than 100K rows and many important features
\t# returns the model object
\tclf = GradientBoostingClassifier(loss=loss, learning_rate=lr, n_estimators=num, max_depth=depth)
\tclf.fit(x, y)
\treturn clf

clf = gbm_classifier(x, y)`;

const gbmClassifierFullCodeWBookmarks = `from sklearn.ensemble import GradientBoostingClassifier
def gbm_classifier(x, y, loss = 'deviance', lr = 0.1, num = 100,  depth = 3):
\t# good for classifying less than 100K rows and many important features
\t# returns the model object
\tclf = GradientBoostingClassifier(loss=loss, learning_rate=lr, n_estimators=num, max_depth=depth)
\tclf.fit(x, y)
\treturn clf

clf = gbm_classifier(, )`;

const gbmClassifierBookmarks = [
  {
    text: 'x',
    location: {
      line: 8,
      ch: 21,
    },
    info: 'input for model',
    type: 'List of lists',
  },
  {
    text: 'y',
    location: {
      line: 8,
      ch: 23,
    },
    info: 'predicted variable for model',
    type: 'List',
  },
  // {
  //   text: 'loss_function',
  //   location: {
  //     line: 4,
  //     ch: 38,
  //   },
  //   info: 'The loss function to be optimized. ‘deviance’ refers to deviance (= logistic regression) for classification with probabilistic outputs. For loss ‘exponential’ gradient boosting recovers the AdaBoost algorithm.',
  //   type: 'String',
  // },
  // {
  //   text: 'lr',
  //   location: {
  //     line: 4,
  //     ch: 54,
  //   },
  //   info: 'Learning rate shrinks the contribution of each tree by learning_rate. There is a trade-off between learning_rate and n_estimators.',
  //   type: 'Float',
  // },
  // {
  //   text: 'num',
  //   location: {
  //     line: 4,
  //     ch: 69,
  //   },
  //   info: 'The number of boosting stages to perform. Gradient boosting is fairly robust to over-fitting so a large number usually results in better performance.',
  //   type: 'Integer',
  // },
  // {
  //   text: 'depth',
  //   location: {
  //     line: 4,
  //     ch: 81,
  //   },
  //   info: 'The maximum depth of the individual regression estimators. The maximum depth limits the number of nodes in the tree. Tune this parameter for best performance; the best value depends on the interaction of the input variables.',
  //   type: 'Integer',
  // },
];

const sgdRegressorFullCode = `from sklearn.linear_model import SGDRegressor
def sgd_regressor(x, y, loss = 'squared_loss', penalty = 'l2', num = 1000):
\t# good for regression tasks with more than 100K rows of training data
\t# returns the model object
\tclf = SGDRegressor(loss=loss, penalty=penalty, max_iter=num)
\tclf.fit(x, y)
\treturn clf

clf = sgd_regressor(x, y)`;

const sgdRegressorFullCodeWBookmarks = `from sklearn.linear_model import SGDRegressor
def sgd_regressor(x, y, loss = 'squared_loss', penalty = 'l2', num = 1000):
\t# good for regression tasks with more than 100K rows of training data
\t# returns the model object
\tclf = SGDRegressor(loss=loss, penalty=penalty, max_iter=num)
\tclf.fit(x, y)
\treturn clf

clf = sgd_regressor(, )`;

const sgdRegressorBookmarks = [
  {
    text: 'x',
    location: {
      line: 8,
      ch: 20,
    },
    info: 'input for model',
    type: 'List of lists',
  },
  {
    text: 'y',
    location: {
      line: 8,
      ch: 22,
    },
    info: 'predicted variable for model',
    type: 'List',
  },
  // {
  //   text: 'loss_function',
  //   location: {
  //     line: 4,
  //     ch: 24,
  //   },
  //   info: 'The loss function to be used. The possible values are ‘squared_loss’, ‘huber’, ‘epsilon_insensitive’, or ‘squared_epsilon_insensitive’',
  //   type: 'String',
  // },
  // {
  //   text: 'penalty_name',
  //   location: {
  //     line: 4,
  //     ch: 34,
  //   },
  //   info: 'The penalty (aka regularization term) to be used. Defaults to ‘l2’ which is the standard regularizer for linear SVM models. ‘l1’ and ‘elasticnet’ might bring sparsity to the model (feature selection) not achievable with ‘l2’.',
  //   type: 'String',
  // },
  // {
  //   text: 'num',
  //   location: {
  //     line: 4,
  //     ch: 45,
  //   },
  //   info: 'The maximum number of passes over the training data (aka epochs)',
  //   type: 'Integer',
  // },
];

const lassoRegressorFullCode = `from sklearn import linear_model
def lasso_regressor(x, y, alpha = 1):
\t# good for regression tasks with less than 100K rows of training data and few important features
\t# returns the model object
\treg = linear_model.Lasso(alpha=alpha)
\treg.fit(x, y)
\treturn reg

reg = lasso_regressor(x, y)`;

const lassoRegressorFullCodeWBookmarks = `from sklearn import linear_model
def lasso_regressor(x, y, alpha = 1):
\t# good for regression tasks with less than 100K rows of training data and few important features
\t# returns the model object
\treg = linear_model.Lasso(alpha=alpha)
\treg.fit(x, y)
\treturn reg

reg = lasso_regressor(, )`;

const lassoRegressorBookmarks = [
  {
    text: 'x',
    location: {
      line: 8,
      ch: 22,
    },
    info: 'input for model',
    type: 'List of lists',
  },
  {
    text: 'y',
    location: {
      line: 8,
      ch: 24,
    },
    info: 'predicted variable for model',
    type: 'List',
  },
  // {
  //   text: 'alpha_val',
  //   location: {
  //     line: 4,
  //     ch: 31,
  //   },
  //   info: 'Constant that multiplies the L1 term. Defaults to 1.0. alpha = 0 is equivalent to an ordinary least squares',
  //   type: 'Float',
  // },
];

const ridgeRegressorFullCode = `from sklearn import linear_model
def ridge_regressor(x, y, alpha = 1):
\t# good for regression tasks with less than 100K rows of training data and many important features
\t# returns the model object
\treg = linear_model.Ridge(alpha=alpha)
\treg.fit(x, y)
\treturn reg

reg = ridge_regressor(x, y)`;

const ridgeRegressorFullCodeWBookmarks = `from sklearn import linear_model
def ridge_regressor(x, y, alpha = 1):
\t# good for regression tasks with less than 100K rows of training data and many important features
\t# returns the model object
\treg = linear_model.Ridge(alpha=alpha)
\treg.fit(x, y)
\treturn reg

reg = ridge_regressor(, )`;

const ridgeRegressorBookmarks = [
  {
    text: 'x',
    location: {
      line: 8,
      ch: 22,
    },
    info: 'input for model',
    type: 'List of lists',
  },
  {
    text: 'y',
    location: {
      line: 8,
      ch: 24,
    },
    info: 'predicted variable for model',
    type: 'List',
  },
  // {
  //   text: 'alpha_val',
  //   location: {
  //     line: 4,
  //     ch: 31,
  //   },
  //   info: 'Regularization strength; must be a positive float. Regularization improves the conditioning of the problem and reduces the variance of the estimates. Larger values specify stronger regularization.',
  //   type: 'Float',
  // },
];

const randomForestRegressorFullCode = `from sklearn.ensemble import RandomForestRegressor
def random_forest_regressor(x, y, num = 100, depth = None):
\t# good for regression tasks with less than 100K rows of training data and many important features
\t# returns the model object
\treg = RandomForestRegressor(n_estimators=num, max_depth=depth)
\treg.fit(x, y)
\treturn reg

reg = random_forest_regressor(x, y)`;

const randomForestRegressorFullCodeWBookmarks = `from sklearn.ensemble import RandomForestRegressor
def random_forest_regressor(x, y, num = 100, depth = None):
\t# good for regression tasks with less than 100K rows of training data and many important features
\t# returns the model object
\treg = RandomForestRegressor(n_estimators=num, max_depth=depth)
\treg.fit(x, y)
\treturn reg

reg = random_forest_regressor(, )`;

const randomForestRegressorBookmarks = [
  {
    text: 'x',
    location: {
      line: 8,
      ch: 30,
    },
    info: 'input for model',
    type: 'List of lists',
  },
  {
    text: 'y',
    location: {
      line: 8,
      ch: 32,
    },
    info: 'predicted variable for model',
    type: 'List',
  },
  // {
  //   text: 'num',
  //   location: {
  //     line: 4,
  //     ch: 41,
  //   },
  //   info: 'The number of trees in the forest.',
  //   type: 'Integer',
  // },
  // {
  //   text: 'depth',
  //   location: {
  //     line: 4,
  //     ch: 53,
  //   },
  //   info: 'The maximum depth of the tree. If None, then nodes are expanded until all leaves are pure or until all leaves contain less than min_samples_split samples.',
  //   type: 'Integer',
  // },
];

const gbmRegressorFullCode = `from sklearn.ensemble import GradientBoostingRegressor
def gbm_regressor(x, y, loss = 'ls', lr = 0.1, num = 100,  depth = 3):
\t# good for regression tasks with less than 100K rows of training data and many important features
\t# returns the model object
\treg = GradientBoostingRegressor(loss=loss, learning_rate=lr, n_estimators=num, max_depth=depth)
\treg.fit(x, y)
\treturn reg

reg = gbm_regressor(x, y)`;

const gbmRegressorFullCodeWBookmarks = `from sklearn.ensemble import GradientBoostingRegressor
def gbm_regressor(x, y, loss = 'ls', lr = 0.1, num = 100,  depth = 3):
\t# good for regression tasks with less than 100K rows of training data and many important features
\t# returns the model object
\treg = GradientBoostingRegressor(loss=loss, learning_rate=lr, n_estimators=num, max_depth=depth)
\treg.fit(x, y)
\treturn reg

reg = gbm_regressor(, )`;

const gbmRegressorBookmarks = [
  {
    text: 'x',
    location: {
      line: 8,
      ch: 20,
    },
    info: 'input for model',
    type: 'List of lists',
  },
  {
    text: 'y',
    location: {
      line: 8,
      ch: 22,
    },
    info: 'predicted variable for model',
    type: 'List',
  },
  // {
  //   text: 'loss_function',
  //   location: {
  //     line: 4,
  //     ch: 37,
  //   },
  //   info: 'Loss function to be optimized. ‘ls’ refers to least squares regression. ‘lad’ (least absolute deviation) is a highly robust loss function solely based on order information of the input variables. ‘huber’ is a combination of the two. ‘quantile’ allows quantile regression (use alpha to specify the quantile).',
  //   type: 'String',
  // },
  // {
  //   text: 'lr',
  //   location: {
  //     line: 4,
  //     ch: 53,
  //   },
  //   info: 'Learning rate shrinks the contribution of each tree by learning_rate. There is a trade-off between learning_rate and n_estimators.',
  //   type: 'Float',
  // },
  // {
  //   text: 'num',
  //   location: {
  //     line: 4,
  //     ch: 68,
  //   },
  //   info: 'The number of boosting stages to perform. Gradient boosting is fairly robust to over-fitting so a large number usually results in better performance.',
  //   type: 'Integer',
  // },
  // {
  //   text: 'depth',
  //   location: {
  //     line: 4,
  //     ch: 80,
  //   },
  //   info: 'Maximum depth of the individual regression estimators. The maximum depth limits the number of nodes in the tree. Tune this parameter for best performance; the best value depends on the interaction of the input variables.',
  //   type: 'Integer',
  // },
];

const prophetRegressorFullCode = `from prophet import Prophet
def prophet_model(df):
\t# good for time series that have strong seasonal effects and several seasons of historical data
\t# df needs to have 2 columns - 'ds' as date or datetime, 'y' as numerical
\tm = Prophet()
\tm.fit(df)
\treturn m

m = prophet_model(df)`;

const prophetRegressorFullCodeWBookmarks = `from prophet import Prophet
def prophet_model(df):
\t# good for time series that have strong seasonal effects and several seasons of historical data
\t# df needs to have 2 columns - 'ds' as date or datetime, 'y' as numerical
\tm = Prophet()
\tm.fit(df)
\treturn m

m = prophet_model()`;

const prophetRegressorBookmarks = [
  {
    text: 'df',
    location: {
      line: 8,
      ch: 18,
    },
    info: 'Data frame to use.',
    type: 'DataFrame',
  },
];

// New stat test 1
const shapiroTestFullCode = (array) => `from scipy.stats import shapiro

stat, p = shapiro(${array})
# p is p value, Usage example: p > 0.05 : Probably Gaussian`;

const shapiroTestFullCodeWBookmarks = `from scipy.stats import shapiro

stat, p = shapiro()
# p is p value, Usage example: p > 0.05 : Probably Gaussian`;

const shapiroTestBookmarks = [
  {
    text: 'array',
    location: {
      line: 2,
      ch: 18,
    },
  },
];

// New stat test 2
const pearsonTestFullCode = (array1, array2) => `from scipy.stats import pearsonr

stat, p = pearsonr(${array1}, ${array2})
# p is p value, Usage example: p > 0.05 : Probably independent`;

const pearsonTestFullCodeWBookmarks = `from scipy.stats import pearsonr

stat, p = pearsonr(, )
# p is p value, Usage example: p > 0.05 : Probably independent`;

const pearsonTestBookmarks = [
  {
    text: 'array1',
    location: {
      line: 2,
      ch: 19,
    },
  },
  {
    text: 'array2',
    location: {
      line: 2,
      ch: 21,
    },
  },
];

// New stat test 3
const chiSquareTestFullCode = (array) => `from scipy.stats import chi2_contingency

stat, p, dof, expected = chi2_contingency(${array})
# p is p value, Usage example: p > 0.05 : Probably independent`;

const chiSquareTestFullCodeWBookmarks = `from scipy.stats import chi2_contingency

stat, p, dof, expected = chi2_contingency()
# p is p value, Usage example: p > 0.05 : Probably independent`;

const chiSquareTestBookmarks = [
  {
    text: 'Array_of_arrays',
    location: {
      line: 2,
      ch: 42,
    },
  },
];

// New stat test 4
const kpssTestFullCode = (array) => `from statsmodels.tsa.stattools import kpss

stat, p, lags, crit = kpss(${array})
# p is p value, Usage example: p > 0.05 : Probably not stationary`;

const kpssTestFullCodeWBookmarks = `from statsmodels.tsa.stattools import kpss

stat, p, lags, crit = kpss()
# p is p value, Usage example: p > 0.05 : Probably not stationary`;

const kpssTestBookmarks = [
  {
    text: 'array',
    location: {
      line: 2,
      ch: 27,
    },
  },
];

// New stat test 5
const adfTestFullCode = (array) => `from statsmodels.tsa.stattools import adfuller

stat, p, lags, obs, crit, t = adfuller(${array})
# p is p value, Usage example: p > 0.05 : Probably not stationary`;

const adfTestFullCodeWBookmarks = `from statsmodels.tsa.stattools import adfuller

stat, p, lags, obs, crit, t = adfuller()
# p is p value, Usage example: p > 0.05 : Probably not stationary`;

const adfTestBookmarks = [
  {
    text: 'array',
    location: {
      line: 2,
      ch: 39,
    },
  },
];

// New stat test 6
const studentTTestFullCode = (array1, array2) => `from scipy.stats import ttest_ind

stat, p = ttest_ind(${array1}, ${array2})
# p is p value, Usage example: p > 0.05 : Probably the same distribution`;

const studentTTestFullCodeWBookmarks = `from scipy.stats import ttest_ind

stat, p = ttest_ind(, )
# p is p value, Usage example: p > 0.05 : Probably the same distribution`;

const studentTTestBookmarks = [
  {
    text: 'array1',
    location: {
      line: 2,
      ch: 20,
    },
  },
  {
    text: 'array2',
    location: {
      line: 2,
      ch: 22,
    },
  },
];

// New stat test 7
const anovaTestFullCode = (array1, array2) => `from scipy.stats import f_oneway

stat, p = f_oneway(${array1}, ${array2})
# p is p value, Usage example: p > 0.05 : Probably the same distribution`;

const anovaTestFullCodeWBookmarks = `from scipy.stats import f_oneway

stat, p = f_oneway(, )
# p is p value, Usage example: p > 0.05 : Probably the same distribution`;

const anovaTestBookmarks = [
  {
    text: 'array1',
    location: {
      line: 2,
      ch: 19,
    },
  },
  {
    text: 'array2',
    location: {
      line: 2,
      ch: 21,
    },
  },
];

export const seedCodeBlocks = {
  oneHotEncoding: {
    fullCode: oneHotEncodingFullCode,
    bookmarks: oneHotEncodingBookmarks,
    codeWithBookmarks: oneHotEncodingCodeWBookmarks,
  },
  minMaxScaler: {
    fullCode: minMaxScalerFullCode,
    bookmarks: minMaxScalerBookmarks,
    codeWithBookmarks: minMaxScalerFullCodeWBookmarks,
  },
  standardize: {
    fullCode: standardizeFullCode,
    bookmarks: standardizeBookmarks,
    codeWithBookmarks: standardizeFullCodeWBookmarks,
  },
  normalize: {
    fullCode: normalizeFullCode,
    bookmarks: normalizeBookmarks,
    codeWithBookmarks: normalizeFullCodeWBookmarks,
  },
  impute: {
    fullCode: imputeFullCode,
    bookmarks: imputeBookmarks,
    codeWithBookmarks: imputeFullCodeWBookmarks,
  },
  trainTestSplit: {
    fullCode: trainTestSplitFullCode,
    bookmarks: trainTestSplitBookmarks,
    codeWithBookmarks: trainTestSplitFullCodeWBookmarks,
  },
  inputOutputSplit: {
    fullCode: inputOutputSplitFullCode,
    bookmarks: inputOutputSplitBookmarks,
    codeWithBookmarks: inputOutputSplitFullCodeWBookmarks,
  },
  sgdClassifier: {
    fullCode: sgdClassifierFullCode,
    bookmarks: sgdClassifierBookmarks,
    codeWithBookmarks: sgdClassifierFullCodeWBookmarks,
  },
  rbfSampler: {
    fullCode: rbfSamplerFullCode,
    bookmarks: rbfSamplerBookmarks,
    codeWithBookmarks: rbfSamplerFullCodeWBookmarks,
  },
  linearSVCClassifier: {
    fullCode: linearSVCClassifierFullCode,
    bookmarks: linearSVCClassifierBookmarks,
    codeWithBookmarks: linearSVCClassifierFullCodeWBookmarks,
  },
  logisticRegressionClassifier: {
    fullCode: logisticRegressionClassifierFullCode,
    bookmarks: logisticRegressionClassifierBookmarks,
    codeWithBookmarks: logisticRegressionClassifierFullCodeWBookmarks,
  },
  naiveBayesClassifier: {
    fullCode: naiveBayesClassifierFullCode,
    bookmarks: naiveBayesClassifierBookmarks,
    codeWithBookmarks: naiveBayesClassifierFullCodeWBookmarks,
  },
  knnClassifier: {
    fullCode: knnClassifierFullCode,
    bookmarks: knnClassifierBookmarks,
    codeWithBookmarks: knnClassifierFullCodeWBookmarks,
  },
  randomForestClassifier: {
    fullCode: randomForestClassifierFullCode,
    bookmarks: randomForestClassifierBookmarks,
    codeWithBookmarks: randomForestClassifierFullCodeWBookmarks,
  },
  gbmClassifier: {
    fullCode: gbmClassifierFullCode,
    bookmarks: gbmClassifierBookmarks,
    codeWithBookmarks: gbmClassifierFullCodeWBookmarks,
  },
  sgdRegressor: {
    fullCode: sgdRegressorFullCode,
    bookmarks: sgdRegressorBookmarks,
    codeWithBookmarks: sgdRegressorFullCodeWBookmarks,
  },
  lassoRegressor: {
    fullCode: lassoRegressorFullCode,
    bookmarks: lassoRegressorBookmarks,
    codeWithBookmarks: lassoRegressorFullCodeWBookmarks,
  },
  ridgeRegressor: {
    fullCode: ridgeRegressorFullCode,
    bookmarks: ridgeRegressorBookmarks,
    codeWithBookmarks: ridgeRegressorFullCodeWBookmarks,
  },
  randomForestRegressor: {
    fullCode: randomForestRegressorFullCode,
    bookmarks: randomForestRegressorBookmarks,
    codeWithBookmarks: randomForestRegressorFullCodeWBookmarks,
  },
  gbmRegressor: {
    fullCode: gbmRegressorFullCode,
    bookmarks: gbmRegressorBookmarks,
    codeWithBookmarks: gbmRegressorFullCodeWBookmarks,
  },
  prophetRegressor: {
    fullCode: prophetRegressorFullCode,
    bookmarks: prophetRegressorBookmarks,
    codeWithBookmarks: prophetRegressorFullCodeWBookmarks,
  },
  shapiroTest: {
    name: 'Shapiro Wilk Test',
    fullCode: shapiroTestFullCode,
    bookmarks: shapiroTestBookmarks,
    codeWithBookmarks: shapiroTestFullCodeWBookmarks,
    nullHypothesis: 'The sample has a Gaussian distribution.',
  },
  pearsonTest: {
    name: 'Pearson Correlation Coefficient',
    fullCode: pearsonTestFullCode,
    bookmarks: pearsonTestBookmarks,
    codeWithBookmarks: pearsonTestFullCodeWBookmarks,
    nullHypothesis: 'The two samples are independent.',
  },
  chiSquareTest: {
    name: 'Chi Square Test',
    fullCode: chiSquareTestFullCode,
    bookmarks: chiSquareTestBookmarks,
    codeWithBookmarks: chiSquareTestFullCodeWBookmarks,
    nullHypothesis: 'The two samples are independent.',
  },
  kpssTest: {
    name: 'KPSS Test',
    fullCode: kpssTestFullCode,
    bookmarks: kpssTestBookmarks,
    codeWithBookmarks: kpssTestFullCodeWBookmarks,
    nullHypothesis: 'The time series is not trend-stationary.',
  },
  adfTest: {
    name: 'Augmented Dickey Fuller Test',
    fullCode: adfTestFullCode,
    bookmarks: adfTestBookmarks,
    codeWithBookmarks: adfTestFullCodeWBookmarks,
    nullHypothesis: 'The time series is non-stationary.',
  },
  studentTTest: {
    name: 'Student\'s T Test',
    fullCode: studentTTestFullCode,
    bookmarks: studentTTestBookmarks,
    codeWithBookmarks: studentTTestFullCodeWBookmarks,
    nullHypothesis: 'The means of the samples are equal.',
  },
  anovaTest: {
    name: 'ANOVA',
    fullCode: anovaTestFullCode,
    bookmarks: anovaTestBookmarks,
    codeWithBookmarks: anovaTestFullCodeWBookmarks,
    nullHypothesis: 'The means of the samples are equal.',
  },
};

export const dummy = null;
