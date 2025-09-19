import { GraphQLBoolean, GraphQLInt, GraphQLObjectType, GraphQLString } from "graphql";


export const userObjectType = new GraphQLObjectType({
    name: 'userTypeObject',
    fields: {
        _id: {type: GraphQLString},
        name: {type: GraphQLString},
        email: {type: GraphQLString},
        password: {type: GraphQLString},
        age: {type: GraphQLInt},
        gender: {type: GraphQLString},
        role: {type: GraphQLString}
    }
})


export const taskObjectType = new GraphQLObjectType({
    name: 'taskObjectType',
    fields: {
        title: {type: GraphQLString},
        userId: {type: GraphQLString},
        isCompleted: {type: GraphQLBoolean}
    }
})